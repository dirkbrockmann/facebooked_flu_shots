import {each,map,range} from 'lodash-es';
import { weightedchoice } from './utils';
import {max} from 'd3';


function component(nodes, index, group) {
	nodes[index].tagged = true;
	nodes[index].group = group;

	const itsneighbors = nodes[index].neighbors.filter(function(d) {
		return !d.tagged
	})
	if (itsneighbors.length == 0) {
		return true;
	} else {
		itsneighbors.forEach(function(nextnode) {
			component(nodes, nextnode.index, group);
		})
		return "hello"
	}
}

function components(nodes) {

	nodes.forEach(function(d) {
		d.tagged = false
	});

	let index = 0, group = 0, tagged = true, groups = [];

	do {

		let cc = component(nodes, index, group);

		let eimer = nodes.filter(function(d) {
			return !d.tagged
		});

		if (eimer.length > 0) {
			index = eimer[0].index;
			group = group + 1;
		} else {
			tagged = false
		}

	} while (tagged)

}


function findgiant(network) {
    const nodes = network.nodes;
	var gs = range(max(nodes, function(n) {
		return n.group
	})+1);
	var comps = [];
	gs.forEach(function(i) {
		nodes.filter(function(d) {
			return d.group == i
		}).length;
		comps.push({
			index: i,
			c: nodes.filter(function(d) {
				return d.group == i
			}).length
		})
	})
	comps.sort(function(a, b ) {
		return b.c - a.c
	})

	var gull = {giant:null,second:null}
	if (comps.length ==  0) {gull.giant=0}
	if (comps.length >  0) {gull.giant=comps[0].index}

	if (comps.length >  1) {gull.second=comps[1].index}

	return gull

}

const compute_degree=(nodes) => {
	each(nodes,n => { n.k = n.neighbors.length;})
}

const ER_network=(N,k0)=>{	
	let links = [];
    let nodes = [];
    nodes = map(range(N),i=>{return {index:i,neighbors:[]}})
    
    each(nodes,(a,i)=>{
        each (nodes,(b,j)=>{
            if (j < i && Math.random()<k0/(N-1)){
				a.neighbors.push(b);
				b.neighbors.push(a);
				links.push({source:a, target:b })
				links.push({source:b, target:a })
			}
        })
    })
    compute_degree(nodes)
    components(nodes)

    return {nodes:nodes, links:links};

}


const BA_network = (N,M0) => {
	let links = [];
	let nodes = [];
    
	nodes = map(range(N),i=>{return {index:i,neighbors:[],targ:false}})
	const ntargets = 2;
	
    // here we make the fully connected seed network with M0 nodes
	for (let i=0;i<M0;i++) {
		nodes[i].targ=true;		
		for (let j=0;j<i;j++){
				nodes[i].neighbors.push(nodes[j]);
				nodes[j].neighbors.push(nodes[i]);
				links.push({"source":nodes[i],"target":nodes[j]});
				links.push({"source":nodes[j],"target":nodes[i]});
		}
	}

	compute_degree(nodes); 

	for (let i=M0;i<N;i++) {
		for (let j=0;j<ntargets;j++){
			if(Math.random()<0.5 || j==0){
			let targets = nodes.filter(function(n){return n.targ})
			let target = weightedchoice(targets)
			target.targ=false
			let a = nodes[i];
			let b = target;
			a.neighbors.push(b);
			b.neighbors.push(a);
			links.push({source:a,target:b})
			links.push({target:b,source:a})}
		}
		compute_degree(nodes); 
		for (let j=0;j<=i;j++){
			nodes[j].targ=true
		}
	}
	compute_degree(nodes)
    components(nodes)
    return {nodes:nodes, links:links};
}


export {BA_network,ER_network,findgiant,compute_degree,components};
	
		
	
// 	compute_degree(nodes)
// 	components(nodes);
// 	gs = findgiant(nodes); 
	
// 	nodes.filter(function(d){return d.group!=0}).forEach(function(n){
// 		targets = nodes.filter(function(d){return d.group==0})
// 		targets = d3.shuffle(targets)
// 		b = targets[0];
// 		a = n;
// 		a.neighbors.push(b);
// 		b.neighbors.push(a);
// 		links.push({source:a, target:b })
// 		links.push({source:b, target:a })
// 	})	
		

// 	compute_degree(nodes)
// 		nodes.forEach(function(d){d.k0=d.k})
// }
