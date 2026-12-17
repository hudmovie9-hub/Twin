import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'open', keys: [K(0, ['pos:-0.3,1.1,0,2.0'], 'FS', 22, 3, 46, {roll: -6, push: 1.25})]},
  {name: 'face', keys: [K(1.6, ['pos:0,1.14,0,0.36'], 'MS', 20, -6, 36, {roll: 7, push: 1.2})]},
  {name: 'drag', keys: [K(3.2, ['pos:-0.6,0.9,0,1.5'], 'FS', 18, 4, 42, {roll: -5, push: 1.2})]},
  {name: 'market', keys: [K(5.65, ['pos:0,1.1,0,1.3'], 'FS', -18, 6, 40, {roll: 5, push: 1.25})]},
  {name: 'shadows', keys: [K(8.1, ['pos:0,1.6,-0.4,2.1'], 'FS', 6, 8, 46, {roll: -4, push: 1.2})]},
  {name: 'alone', keys: [K(10.7, ['pos:0,1.1,0,2.2'], 'FS', -40, 14, 44, {roll: -5, push: 0.75})]},
  {name: 'noodle', keys: [K(13.25, ['pos:0,1.1,0,1.4'], 'FS', 24, 8, 42, {roll: -4, push: 1.25})]},
  {name: 'bowls', keys: [K(15.6, ['pos:0,0.95,0.4,0.7'], 'FS', 8, 28, 38, {roll: 5, push: 1.2})]},
  {name: 'rule', keys: [K(18.5, ['pos:0,1.5,0,1.2'], 'FS', -14, -4, 40, {roll: -5, push: 1.3})]},
  {name: 'class', keys: [K(22.5, ['pos:0,1.0,0,1.2'], 'FS', 20, 8, 42, {roll: 4, push: 1.2})]},
  {name: 'nopick', keys: [K(25.1, ['pos:0.8,1.0,0,2.0'], 'FS', -30, 12, 44, {roll: -4, push: 0.8})]},
  {name: 'mountain', keys: [K(26.85, ['pos:0,3.0,-8,5.0'], 'FS', 8, -1, 50, {roll: -3, push: 1.3})]},
  {name: 'wall', keys: [K(30.4, ['pos:0,1.8,-2,3.0'], 'FS', -24, 6, 48, {roll: 6, push: 1.2})]},
  {name: 'fall', keys: [K(32.3, ['pos:0,0.8,0,2.0'], 'FS', 30, 12, 46, {roll: -8, push: 1.2})]},
  {name: 'slow', keys: [K(34.85, ['pos:0,1.0,0,0.9'], 'MS', -18, -6, 40, {roll: 7, push: 1.3})]},
  {name: 'blade', keys: [K(36.9, ['pos:0,1.3,0,0.9'], 'FS', 34, -7, 42, {roll: -9, push: 1.3})]},
  {name: 'him', keys: [K(39.3, ['pos:0,1.15,0,0.45'], 'MS', -12, -10, 38, {roll: 6, push: 1.3})]},
  {name: 'clones', keys: [K(40.05, ['pos:0,0.8,-0.6,2.1'], 'FS', 6, 18, 48, {roll: -4, push: 1.05})]},
  {name: 'ask', keys: [K(43.8, ['pos:0,1.1,0,1.3'], 'FS', 28, 4, 40, {roll: 4, push: 1.2})]},
  {name: 'grin', keys: [K(48.1, ['pos:0.5,1.25,0,0.4'], 'MS', -22, -5, 36, {roll: -6, push: 1.2})]},
  {name: 'oath', keys: [K(49.2, ['pos:0.5,1.2,0,0.9'], 'FS', 16, -9, 42, {roll: 5, push: 1.25})]},
  {name: 'stay', keys: [K(53.9, ['pos:0,1.1,0,1.5'], 'FS', -32, 10, 42, {roll: -4, push: 0.8})]},
  {name: 'eyes', keys: [K(58.6, ['pos:0,1.3,0,0.3'], 'MS', 0, 0, 34, {roll: 0, push: 1.35})]},
  {name: 'after', keys: [K(61.65, ['pos:-0.6,1.1,0,0.6'], 'MS', 26, -4, 38, {roll: 7, push: 1.2})]},
  {name: 'next', keys: [K(63.15, ['pos:0,1.1,0,1.3'], 'FS', -6, 9, 40, {roll: -3, push: 1.2})]},
  {name: 'end', keys: [K(65.2, ['pos:0,0.95,0.4,0.9'], 'FS', 10, 22, 38, {roll: 4, push: 0.85})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
