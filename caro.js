class Carousel {
  constructor(element) {
    this.element = element;
    this.items = element.querySelectorAll('.carousel-item');
    this.index = 0;
  }
  next() {
    this.items[this.index].style.display = 'none';
    this.index = (this.index + 1) % this.items.length;
    this.items[this.index].style.display = 'block';
  }
  prev() {
    this.items[this.index].style.display = 'none';
    this.index = (this.index - 1 + this.items.length) % this.items.length;
    this.items[this.index].style.display = 'block';
  }
  slideTo(i) {
    this.items[this.index].style.display = 'none';
    this.index = i;
    this.items[this.index].style.display = 'block';
  }
}
export default Carousel;
