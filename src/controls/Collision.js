export class Collision { constructor(bounds){this.bounds=bounds} valid(x,z){return x>this.bounds.minX&&x<this.bounds.maxX&&z>this.bounds.minZ&&z<this.bounds.maxZ} }
