// this sets up the controls in the control panel
// it adds the widgets to the container and generates attaches the widget to the 
// variables and parameters defined in parameters.js

import * as widgets from "d3-widgets"
import {range,map,each} from "lodash-es"

import cfg from "./config.js"
import parameters from "./parameters.js"
import {format, style} from "d3"
import styles from "./styles.module.css"
import {man} from "./utils.js"

import {toArray,add_id_label,add_widget,get_variables,get_booleans,get_choices} from "./utils.js"


// defined variables for variables, booleans and choices, extracting the information from parameters.js

const variables = get_variables(parameters);
const choices = get_choices(parameters);

// adding ids and labels to the variables based on names for the variables, see utils.js for the function add_id_label

add_id_label(variables)
add_id_label(choices)

// making arrays for the three types of parameters

const va = toArray(variables);
const ch = toArray(choices);

// making the slider widgets objects, based on the variables

const sliders = map(va,
		v => widgets.slider()
					.id(v.id)
					.label("")
					.range(v.range)
					.value(v.default)
					.size(cfg.widgets.slider_size)
					.knob(cfg.widgets.slider_knob_size)
					.girth(cfg.widgets.slider_girth)
					.show(false)
		);

// making the toggle widgets objects, based on the switches
		

// making the radio widgets objects, based on the choices
		
const radios = map(ch, 
		v => widgets.radio()
					.choices(v.choices)
					.id(v.id)
					.value(v.default)
					.orientation(cfg.widgets.radio_orientation)
					.labelposition(cfg.widgets.radio_label_position)
					
		);

	

add_widget(va,sliders);
add_widget(ch,radios);


const random = widgets.button().actions(["push","rewind"]).id("random").label("random")
const strongly = widgets.button().actions(["push","rewind"]).id("strongly").label("strongly connected")
const neighbor = widgets.button().actions(["push","rewind"]).id("neighbor").label("random neighbors")

const buttons = [random,strongly,neighbor];

each(buttons, bu => bu.size(cfg.widgets.button_size));

export default (controls,grid)=>{

	const legend = cfg.widgets.legend;

	const sl_pos=grid.position(cfg.widgets.slider_anchor.x,cfg.widgets.slider_anchor.y);
	const ra_pos=grid.position(cfg.widgets.radio_anchor.x,cfg.widgets.radio_anchor.y);
	const la_pos=grid.position(cfg.widgets.text_anchor.x,cfg.widgets.text_anchor.y);

	const bu_pos=grid.position(range(buttons.length)
			.map(x=>(cfg.widgets.button_anchor.x+cfg.widgets.button_gap*x)),
				cfg.widgets.button_anchor.y);
	
	const leg_pos=grid.position(cfg.widgets.legend_anchor.x,range(legend.length)
			.map(x=>(cfg.widgets.legend_anchor.y+cfg.widgets.legend_gap*x)));
				


	sliders[0].position(sl_pos);
	radios[0].position(ra_pos)
		.size(cfg.widgets.radio_size).shape(cfg.widgets.radio_shape)
	
	buttons.forEach((bu,i) => bu.position(bu_pos[i]));


	controls.selectAll(null).data(sliders).enter().append(widgets.widget);
	controls.selectAll(null).data(buttons).enter().append(widgets.widget);
	controls.selectAll(null).data(radios).enter().append(widgets.widget);

	const leg = controls.selectAll(null).data(legend).enter().append("g")
		.attr("class",styles.legend)
		.attr("transform",(d,i)=>"translate("+leg_pos[i].x+","+leg_pos[i].y+")")

	leg.append("text")
		.attr("class",styles.legend_label)
		.style("font-size",cfg.widgets.legend_font_size+"px")
		.text(d=>{return d})
	
	leg.append("path").attr("class",styles.man)
			.attr("d",man)
			.attr("transform",d =>{ return "translate(-24,-20)scale("+parameters.personscale+")"})
			.style("stroke-width",""+0.5/parameters.personscale+"px")
			.classed(styles.giant,(d,i)=>{return i===1})
			.classed(styles.vacc,(d,i)=>{return i===2})
			.classed(styles.herd,(d,i)=>{return i===0});

	controls.selectAll(null).data([sliders[0].value()]).enter().append("text")
		.attr("x",la_pos.x)
		.attr("y",la_pos.y)
		.style("font-size",cfg.widgets.text_size+"px")
		.text(d=>{return "Vaccinate " + format(".2f")(d*100)+"%"})
		.attr("class",styles.vaccination_label)
	
		
	controls.selectAll(null).data(["A","B","C"]).enter().append("text")
		.attr("class",styles.button_label)
		.attr("x",(d,i)=>bu_pos[i].x)
		.attr("y",(d,i)=>bu_pos[i].y)
		.style("font-size",cfg.widgets.button_text_size+"px")
		.text(d=>{return d})
		.attr("transform","translate(-"+cfg.widgets.button_text_size/3+","+cfg.widgets.button_text_size/3+")")
		.attr("pointer-events","none")

}

// here are all the exported objects, all the parameters, their associated widgets and the action buttons

export {buttons,sliders,radios,variables,choices}


