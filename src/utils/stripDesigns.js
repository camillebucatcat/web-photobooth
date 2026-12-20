import blackStrip from '../assets/strips/black-strip.png'
import darkFrames from '../assets/strips/dark-frames.png'
import lightFrames from '../assets/strips/light-frames.png'
import pinkBows from '../assets/strips/pink-bows.png'
import stripSkectch from '../assets/strips/strip-sketch.png'
import stripSkectchHeart from '../assets/strips/strip-sketch-heart.png'
import stripChristmasGift from '../assets/strips/strip-christmas-gift.png'
import stripChristmas from '../assets/strips/strip-christmas.png'

export const STRIP_SIZE = {
  width: 507,
  height: 2644,
}

export const STRIP_PHOTO_SLOTS = [
  { left: 20, top: 20, width: 467, height: 636 },
  { left: 20, top: 676, width: 467, height: 636 },
  { left: 20, top: 1330, width: 467, height: 636 },
  { left: 20, top: 1984, width: 467, height: 636 },
  { left: 20, top: 2638, width: 467, height: 636 },
  { left: 20, top: 3292, width: 467, height: 636 },
  { left: 20, top: 3946, width: 467, height: 636 },
]

export const STRIP_DESIGNS = [
  { id: 'dark-frames', name: 'Four-frame layout', image: darkFrames },
  { id: 'black-strip', name: 'Black strip', image: blackStrip },
  { id: 'pink-bows', name: 'Pink bows', image: pinkBows },
  { id: 'light-frames', name: 'Light frames', image: lightFrames },
  { id: 'strip-sketch', name: 'Strip sketch', image: stripSkectch },
  { id: 'strip-sketch-heart', name: 'Strip sketch (heart)', image: stripSkectchHeart },
  { id: 'strip-christmas-gift', name: 'Strip Christmas gift', image: stripChristmasGift },
  { id: 'strip-christmas', name: 'Strip Christmas', image: stripChristmas },
]
