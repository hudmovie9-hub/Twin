// LEGEND v1 camera (SensBlox style: one gliding take, 3.5-4.7 s per beat, always moving). Each key = one beat of the narration.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'street', why: 'drone glide over the street (0-3.9 "In this town"), arc to the fire hand (3.97), pull back for lightning/ice/darkness (5.2), low push-in on the big blast (6.4), sweep to the kid (8.7)', keys: [
    K(0.0, ['pos:-1.0,1.2,7.0,3.2'], 'FS', -62, 10, 46, {push: 1.04}),
    K(3.7, ['pos:-3.3,1.35,7.0,1.0'], 'MS', -22, 5, 38, {move: 'arc', lead: 0.2, dur: 1.2}),
    K(5.1, ['pos:0.0,1.3,7.0,2.6'], 'FS', 14, 4, 44, {move: 'dolly', lead: 0.2, dur: 1.1}),
    K(6.3, ['pos:0.5,2.6,6.0,2.8'], 'WS', 4, 2, 56, {move: 'dolly', lead: 0.2, dur: 2.0, push: 1.1}),
    K(8.6, ['pos:4.0,1.2,7.2,2.2'], 'FS', -34, 5, 42, {move: 'arc', lead: 0.2, dur: 1.2}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
