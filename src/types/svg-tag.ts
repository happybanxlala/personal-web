class SvgPath {
    key: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    isOrigin: boolean;

    constructor(key: string, x1: number, y1: number, x2: number, y2: number) {
        this.key = key; this.x1 = x1; this.y1 = y1; this.x2 = x2; this.y2 = y2;
        this.isOrigin = this.x1 == this.x2 && this.y1 == this.y2;
    }
}

export default SvgPath;