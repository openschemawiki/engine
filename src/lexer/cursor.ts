export class Cursor {
	i = 0;
	constructor(public readonly src: string) {}

	peek(n = 0) {
		return this.src[this.i + n];
	}
	next() {
		return this.src[this.i++];
	}
	eof() {
		return this.i >= this.src.length;
	}
}
