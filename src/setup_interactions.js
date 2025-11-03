// here all functions are connected to the widgets, these functions can be defined here, like the 
// startstop function connected to the go button, or they can be functions defined elsewhere,
// like the initialization functions, or reset parameter functions. Regardless, here
// all functions that need to be execuded for example if a controls element is modified, are connected
// to the update() method of an widget object. See below.


import {interval} from "d3"
import * as ct from "./controls.js"
import cfg from "./config.js"
import param from "./parameters.js"
import resetparameters from "./reset_parameters.js"
import {go,initialize} from "./simulation.js"
import styles from "./styles.module.css"
import {format, style} from "d3"




const startstop = (choice,display,controls,config) => {
	param.vaccination_strategy=choice;
	if(ct.buttons[choice].value() == 1) {
		go(display,config);
		controls.select("#button_random").classed(styles.inactive, choice!=0);
		controls.select("#button_strongly").classed(styles.inactive, choice!=1);
		controls.select("#button_neighbor").classed(styles.inactive, choice!=2);
		controls.selectAll("."+styles.button_label).classed(styles.inactive, true);
	
	} else {
		initialize(display,config);
		controls.select("#button_random").classed(styles.inactive, false);
		controls.select("#button_strongly").classed(styles.inactive, false);
		controls.select("#button_neighbor").classed(styles.inactive, false);
		controls.selectAll("."+styles.button_label).classed(styles.inactive, false);
	}
}


export default (display,controls,config) => {
	ct.buttons[0].update(() => startstop(0,display,controls,config))
	ct.buttons[1].update(() => startstop(1,display,controls,config))
	ct.buttons[2].update(() => startstop(2,display,controls,config))
	param.network_type.widget.update(() => {
		initialize(display,config)		
		if(ct.buttons[0].value()==1){
			ct.buttons[0].press(controls)			
		}
		if(ct.buttons[1].value()==1){
			ct.buttons[1].press(controls)			
		}
		if(ct.buttons[2].value()==1){
			ct.buttons[2].press(controls)			
		}
	})
	param.vaccination.widget.update(() => {
		controls.selectAll("."+styles.vaccination_label)
			.data([ct.sliders[0].value()])
			.text(d=>{return "Vaccinate " + format(".2f")(d*100)+"%"});
	})
}
