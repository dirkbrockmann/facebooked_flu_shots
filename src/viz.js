// This is the core module for the implementation of the visualization
// It's analogous to model.js in terms of its relation to other modules,
// e.g. it reads the parameters and provides initialize, go and update functions
// to simulation.js where they get bundled with the analogous functions in model.js
// the observables and variables exported in model.js, e.g. the quantities
// used for the actual visualizations are also imported to viz.js

import * as d3 from "d3"
import param from "./parameters.js"
import {network} from "./model.js"
import styles from "./styles.module.css"
import {man} from "./utils.js"
import {max,maxBy,filter} from "lodash-es"
import cfg from "./config.js"

const L = param.L;
const X = d3.scaleLinear().domain([-L,L]);
const Y = d3.scaleLinear().domain([-L,L]);
var	S = d3.scaleLinear().domain([0,40]).range([0.75,2]);

var simulation,link=[],node=[];

const initialize = (display,config) => {

	const W = config.display_size.width;
	const H = config.display_size.height;
	
	X.range([0,W]);	Y.range([0,H]);
	
	display.selectAll("#origin").remove();
	
	const origin = display.append("g")
		.attr("id","origin")

	simulation = d3.forceSimulation(network.nodes)
	    .force("charge", d3.forceManyBody().strength(cfg.simulation.charge))
	    .force("link", d3.forceLink(network.links).distance(cfg.simulation.link_distance).strength(cfg.simulation.link_strength))
		.alphaMin(0.01)
	    .force("x", d3.forceX().strength(0.15))
	    .force("y", d3.forceY().strength(0.15))
	    .on("tick", ticked)
	
	
	link = origin.selectAll("."+styles.edge).data(network.links, function(d) { return d.source.index + "-" + d.target.index; }).enter().append("line")
		.attr("class",styles.edge)	
		.attr("x1",d=>X(d.source.x))
		.attr("y1",d=>Y(d.source.y))
		.attr("x2",d=>X(d.target.x))
		.attr("y2",d=>Y(d.target.y))


	node = origin.selectAll("."+styles.node).data(network.nodes).enter().append("g")
		.attr("class",styles.node)
		.attr("transform",function(d){return "translate("+X(d.x)+","+Y(d.y)+")"})
		.call(d3.drag()
    	.on("start", dragstarted)
    	.on("drag", dragged)
    	.on("end", dragended))

	node.append("path").attr("class",styles.man)
		.attr("d",man)
		.attr("transform",d =>{ return "translate(-4,-10)scale("+S(d.k)*param.personscale+")"})
		.style("stroke-width",""+0.5/param.personscale+"px")
		display.selectAll("."+styles.man)
		.classed(styles.giant,false)
		.classed(styles.vacc,false)
		.classed(styles.herd,false)
	
	
};

// the go function, this is bundled in simulation.js with the go function of
// the model, typically this is the iteration function of the model that
// is run in the explorable. It contains the code that updates the parts of the display
// panel as a function of the model quantities.

const go = (display,config) => {
	//S.domain([0,maxBy(network.nodes,'k').k]);
	link = link.data(network.links, function(d) { return d.source.index + "-" + d.target.index; });
	link.exit().remove();
	link = link.enter().insert("line",".node").attr("class","edge").merge(link)

	simulation.force("link", d3.forceLink(network.links).distance(cfg.simulation.link_distance).strength(cfg.simulation.link_strength))
	simulation.alpha(0.3).restart();

	display.selectAll("."+styles.man)
		.classed(styles.herd,d=>{return d.vacc==false})
		.classed(styles.giant,d=>{return d.group==network.gs.giant})
		.classed(styles.vacc,d=>{return d.vacc==true})
		
		.attr("transform",d =>{ return "translate(-4,-10)scale("+S(d.k)*param.personscale+")"})
		.style("stroke-width",""+0.5/param.personscale+"px")
	
}

// the update function is usually not required for running the explorable. Sometimes
// it makes sense to have it, e.g. to update the visualization, if a parameter is changed,
// e.g. a radio button is pressed, when the system is not running, e.g. when it is paused.

function ticked(){
  link
      .attr("x1", d=>X(d.source.x))
      .attr("y1", d=>Y(d.source.y))
      .attr("x2", d=>X(d.target.x))
      .attr("y2", d=>Y(d.target.y));

  node
	.attr("transform",function(d){return "translate("+X(d.x)+","+Y(d.y)+")"})	

}

function dragstarted(event,d) {
  if (!event.active) simulation.alphaTarget(0.3).restart();
  d.fx = d.x;
  d.fy = d.y;
}


function dragged(event,d) {
 d.fx = event.x;
 d.fy = event.y;
}

function dragended(event,d) {
  if (!event.active) simulation.alphaTarget(0);
  d.fx = null;
  d.fy = null;
}


export {initialize,go}
