export default class NativeScroll {
  constructor(){ document.documentElement.classList.add('nativeScroll') }
  destroy(){ document.documentElement.classList.remove('nativeScroll') }
}
