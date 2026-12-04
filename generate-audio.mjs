import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const directory = dirname(fileURLToPath(import.meta.url));
const sampleRate = 24000;
const duration = 24;
const tracks = [
  { file: 'backstage.wav', tempo: 104, chords: [[45,52,55,60],[41,48,53,57],[48,55,59,64],[43,50,53,58]], color: .6 },
  { file: 'silver-hour.wav', tempo: 86, chords: [[50,57,60,65],[46,53,58,62],[53,60,64,69],[48,55,58,62]], color: .36 },
  { file: 'afterimage.wav', tempo: 118, chords: [[43,50,53,58],[46,53,57,62],[48,55,58,63],[41,48,52,57]], color: .83 }
];
const frequency = midi => 440 * 2 ** ((midi-69)/12);
const tau = Math.PI*2;
function writeWave(name, data) {
  const buffer = Buffer.alloc(44+data.length*2);
  buffer.write('RIFF',0); buffer.writeUInt32LE(buffer.length-8,4);buffer.write('WAVE',8);
  buffer.write('fmt ',12);buffer.writeUInt32LE(16,16);buffer.writeUInt16LE(1,20);
  buffer.writeUInt16LE(1,22);buffer.writeUInt32LE(sampleRate,24);buffer.writeUInt32LE(sampleRate*2,28);
  buffer.writeUInt16LE(2,32);buffer.writeUInt16LE(16,34);buffer.write('data',36);buffer.writeUInt32LE(data.length*2,40);
  for(let i=0;i<data.length;i++) buffer.writeInt16LE(Math.round(Math.min(1,Math.max(-1,data[i]))*32767),44+i*2);
  writeFileSync(join(directory,name),buffer);
}
for(const track of tracks) {
  const beat=60/track.tempo, phrase=beat*4, out=new Float32Array(sampleRate*duration);
  let noiseState=0x9f4f12;
  for(let i=0;i<out.length;i++){
    const time=i/sampleRate;
    const chordIndex=Math.floor(time/phrase)%track.chords.length;
    const chord=track.chords[chordIndex];
    const chordTime=time%phrase;
    const fade=Math.min(1,chordTime/.20,(phrase-chordTime)/.23);
    let pad=0;
    for(let n=0;n<chord.length;n++){
      const f=frequency(chord[n]+12);
      pad+=(Math.sin(tau*f*time+n*.5)+.22*Math.sin(tau*(f*.997)*time+n))*.036;
    }
    const pulse=time%(beat*.5), index=Math.floor(time/(beat*.5))%8;
    const pattern=[0,2,1,3,2,1,3,1];
    const leadF=frequency(chord[pattern[index]]+24);
    const pluck=(Math.sin(tau*leadF*pulse)+track.color*.2*Math.sin(tau*leadF*2*pulse))*
      Math.min(1,pulse/.009)*Math.exp(-pulse*8)*.075;
    const bassF=frequency(chord[0]-12);
    const beatTime=time%beat;
    const bass=(Math.sin(tau*bassF*beatTime)+.18*Math.sin(tau*bassF*2*beatTime))*
      Math.min(1,beatTime/.025)*Math.exp(-beatTime*3)*.10;
    const kick=Math.sin(tau*(48*beatTime+17*(1-Math.exp(-beatTime*24))/24))*Math.exp(-beatTime*12)*.17;
    noiseState=(noiseState*1664525+1013904223)>>>0;
    const white=(noiseState/4294967296)*2-1;
    const hatTime=time%(beat*.5);
    const hat=white*Math.exp(-hatTime*45)*.045;
    const envelope=Math.min(1,time/.65,(duration-time)/.85);
    out[i]=(pad*fade+pluck+bass+kick+hat)*envelope*.9;
  }
  writeWave(track.file,out);
}
