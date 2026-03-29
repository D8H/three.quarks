// https://en.wikipedia.org/wiki/Linear_interpolation
function lerp( x: number, y: number, t : number) {

	return ( 1 - t ) * x + t * y;

}

const MathUtils = {
	lerp: lerp,
};

export {
	lerp,
	MathUtils
};
