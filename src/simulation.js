// this connects the model and the visualization. For each we have three categories of events
// 1. initialization, 2. update, 3. iteration
// this is used by index.js, e.g. to initialize the explorable

import {initialize as model_init, go as model_go} from "./model.js"
import {initialize as visual_init, go as visual_go} from "./viz.js"

function go (display,config) {
	model_go();
	visual_go(display,config);
};

function initialize (display,config) {

	model_init();
	visual_init(display,config); 
};


export {go,initialize}