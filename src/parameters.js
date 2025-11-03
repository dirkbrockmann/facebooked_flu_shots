// this object defines the parameters of the model
// - constants
// - variables (connected to sliders) properties range and default
// - choices (connected to radios) properties choices and default
// - switches (connected to toggles) property default
// utils.js provides methods for extracting various types of parameters for later use

export default {
		k0:2.5,
		m0:5,
		N:200,
		L:300,
		personscale:0.06,		
		vaccination: {
			range:[0,.9],
			default:0.38
		},
		network_type : {
			choices:["Erdos Renyi","Albert Barabasi"],
		default:0
		}
}

