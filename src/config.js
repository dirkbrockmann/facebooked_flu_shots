// the global properties of the explorable, widget geometries etc. depending on the choice and application
// you are free to define new variables and properties for later access and for setting up the explorable
// the only place this is needed is for setting up the interactions in setup_interactions.js and in
// controls.js

import {text} from "d3";

export default { 
	widgets:{
		slider_size: 400,
		slider_anchor: {x:1,y:2},
		slider_knob_size:18,
		slider_girth:16,
		button_size: 120,
		button_anchor:{x:2,y:5},
		button_gap:4,
		radio_anchor:{x:1,y:9},
		radio_size:50,
		radio_orientation:"vertical",
		radio_label_position:"right",
		radio_shape:"rect",
		text_anchor:{x:3,y:1},
		text_size:30,
		button_text_size:40,
		legend_anchor:{x:7,y:9},
		legend_gap:1,
		legend_font_size:16,
		legend: ["not vaccinated","largest component","vaccinated"]
	},
	simulation: {
		delay:10,
		charge:-70,
		link_distance:30,
		link_strength:0.5
	}
}