// this is a module that contains most of the explorable specific code
// the "math" of the explorable, the model itself, without the elements
// of visualization which are done in viz.js

import param from "./parameters.js"
import {filter,shuffle,range,each} from "lodash-es"

import {ER_network,BA_network,findgiant,compute_degree,components} from "./networks.js"

const L = param.L;
const dt = param.dt;
const N = param.N;

// typically objects needed for the explorable
// are defined here

var network = [];

const random_vax=()=>{
	let vax_nodes_ix = shuffle(range(N));
	let nodes = network.nodes;
	let links = network.links;
	
	var count = 0;
		while(count++<param.vaccination.widget.value()*N){
			let n = nodes[vax_nodes_ix[count]];
			n.vacc=true
			n.neighbors.forEach(function(m){
				m.neighbors=m.neighbors.filter(function(k){return k!=n})
			})
			n.neighbors=[];
		}
	
		links = [];
		nodes.forEach(function(n){
			n.neighbors.forEach(function(m){
				links.push({"source":n,"target":m});
				links.push({"source":m,"target":n});
			})
		})
		network.links=links;
		network.nodes=nodes;
		
		
}

const hub_vax= ()=>{

	let nodes = network.nodes;
	let links = network.links;

	let x = nodes.map(function(d,i){return {i:i,k:d.k}})
		.sort(function(a,b){return b.k-a.k}).map(function(d){return d.i})
	
	let count = 0;
	while(count<param.vaccination.widget.value()*N){
		let n = nodes[x[count]];
		n.vacc=true
		n.neighbors.forEach(function(m){
			m.neighbors=m.neighbors.filter(function(k){return k!=n})
		})
		n.neighbors=[];
		count++;
	}
	
	links = [];
	nodes.forEach(function(n){
		n.neighbors.forEach(function(m){
			links.push({"source":n,"target":m});
			links.push({"source":m,"target":n});
		})
	})

	network.links=links;
	network.nodes=nodes;
}


const neighbor_vax = () => {
	let nodes = network.nodes;
	let links = network.links;
		
	let x = shuffle(range(N));
	let nnlist = [];
	let count = 0;
	while(count<param.vaccination.widget.value()*N){
		
		let nn = nodes[x[count]].neighbors;
		count++
		if(nn.length==0) continue;
		let nnix = shuffle(range(nn.length));
		nnlist.push(nn[nnix[0]])
		
	}
	
	nnlist.forEach(function(n){
		n.neighbors.forEach(function(m){
			m.neighbors=m.neighbors.filter(function(k){return k!=n})
		})
		n.neighbors=[];
		n.vacc=true
	})

	links = [];
	nodes.forEach(function(n){
		n.neighbors.forEach(function(m){
			links.push({"source":n,"target":m});
			links.push({"source":m,"target":n});
		})
	})
	network.links=links;
	network.nodes=nodes;
	
}

const initialize = () => {

	if(param.network_type.widget.value()==0){
		network = ER_network(param.N,param.k0);
		
	} else {
		network = BA_network(param.N,param.m0);
	}

	each(network.nodes,n=>{n.vacc=false})
	network.gs=findgiant(network);
	
};

// the go function, this is bundled in simulation.js with the go function of
// the visualization, typically this is the iteration function of the model that
// is run in the explorable.

const go  = () => {
	
	if (param.vaccination_strategy==0){
		random_vax();
	}
	if (param.vaccination_strategy==1){
		hub_vax();
	}
	if (param.vaccination_strategy==2){
		neighbor_vax();
	}

	compute_degree(network.nodes)
	components(network.nodes)
	network.gs=findgiant(network);
}

// the update function is usually not required for running the explorable. Sometimes
// it makes sense to have it, e.g. to update the model, if a parameter is changed,
// e.g. a radio button is pressed. 


// the three functions initialize, go and update are exported, also all variables
// that are required for the visualization
export {network,initialize,go}
