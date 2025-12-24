---
title: leiden-flamegraph
date: 2025-11-28
draft: false
pinned: false 
tags: [graphs, algorithms, c++]
links: []
summary: "A C++ implementation of the Leiden algorithm" 
---

I am taking a course right now about algorithms which have a bad worst case runtime in theory, but run suprisingly well on many real world instances if they are structured properly. This can be observed well on different classes of graphs. Road networks for example have a very different structure than social networks, and usually contain many more hubs and somehwat follow the [Six Degrees of Separation](https://en.wikipedia.org/wiki/Six_degrees_of_separation) principle. It's the general idea that such structures often follow the "law", that any two nodes are always only six or fewer hops away from each other. There are some funny websites implementing this like [www.sixdegreesofwikipedia.com](https://www.sixdegreesofwikipedia.com/) which applies it to linking between Wikipedia articles or the [Oracle of Bacon](https://oracleofbacon.org/), which visualizes the connections around Kevin Bacon (or any other actor). In the second case, the number of hops is called the "Bacon number". Generally finding a connection with a large difference is very difficult, apparently Sofia Vergara has a Bacon number of infinity (= no connection), but finding the highest number is the real challenge (this if equivalent to finding the diameter of the graph). 

Hubs like those that can be found in social networks can speed up certain algorithms a lot. For example, Bi-Directional BFS is much faster than traditional when it can use such hubs as compared to graphs with a different structure. 

We were handed a dataset of different graphs and told to inspect them for different properties. There are many easy ways to do this, and many libraries already implementing tools to work with graphs on that level. When trying those out I had the idea to combine a certain algorithm, namely the [Leiden Algorithm](https://en.wikipedia.org/wiki/Leiden_algorithm) with a tool for visualizing hierarchical data  that I like called [Flame Graphs](https://www.brendangregg.com/flamegraphs.html).

### Flamegraph
This visualization was originally created by [Brendan Gregg](https://www.brendangregg.com/flamegraphs.html) to visualize stack traces of profiled software (which is what I normally use it for). With it, it's easy to identify resource flow like frequent code-paths. It also looks very pretty: 

![Taken from https://github.com/brendangregg/FlameGraph](/images/leiden-flamegraph/flamegraph-example.svg)

Image taken from the [FlameGraph Github](https://github.com/brendangregg/FlameGraph). 

#### .folded format
It's really easy to work with flamegraph since it relies on a very simple text format called **.folded**, which the visualization script uses as input. To provide an example: 

```bash
main;init;load_config 13
main;handle_request;parse 42
main;handle_request;render_page 37
```

which results in: 
![Example FlameGraph](/images/leiden-flamegraph/ex.svg)

Each line represents one stack trace, and the functions are written in order from root to leaf, separated by semicolons. At the end of the lline is a number showing how many times that exact stack was seen. 

So in this example the stack `main` → `handle_request` → `parse` was hit 42 times.

### Louvain/Leiden Algorithm
Finding hubs/clusters like that can be done in many ways. Inspecting the degree variance is one such way, and libraries like [igraph](https://igraph.org/) typically keep the graph structured in an adjacency list style, so the degree of a vertice can be calculated in an easy way like 

$$
\deg(v) = \operatorname{length}(\mathrm{adjacency\_list}[v])
$$
Another way to get a measure for a graphs clustering would be to find the clustering coefficient. This is often done with triangle counting. 

$$
C_{global} = \frac{3 \times \text{total triangles}}{\text{number of connected triplets} }
$$

It's basically the probability that two neighbors of a node are also connected. Anyways, when doing research on this topic I found the [Louvain algorithm](https://en.wikipedia.org/wiki/Louvain_method) and the [Leiden algorithm](https://en.wikipedia.org/wiki/Leiden_algorithm). Both aim at detecting communities in graphs, and the Leiden algorithm is technically a modification of the Louvain method. Leiden was developed by Traag *et al*.[^1]

[^1]: Traag, Vincent A; Waltman, Ludo; van Eck, Nees Jan (26 March 2019). "From Louvain to Leiden: guaranteeing well-connected communities". *Scientific Reports*. 9 (1): 5233. arXiv:1810.08473. doi:10.1038/s41598-019-41695-z. PMC 6435756. PMID 30914743. at the university of Leiden, Netherlands.

The goal is to partition the graph into groups of nodes that are more densely connected internally than externally, and then generate heirarchies from that. Both use a measure for this *modularity* and maximizes this between the groups (lots of edges inside, few edges between). The algorithm has three distinct stages:

1. **Move nodes**: Each node is reassigned to the community where it increases “modularity” the most, basically trying to join the group where it fits best.
2. **Refine**: Communities are split if they’re not well-connected internally, making sure each group is tightly knit.
3. **Aggregate**: Communities are collapsed into single “super-nodes,” creating a smaller network, and the process repeats to find bigger-scale structure.

![Illustration](/images/leiden-flamegraph/Leiden-algorithm.png) Image of Leiden algorithm steps.[^2] 
[^2]: [Wikipedia](https://en.wikipedia.org/wiki/Leiden_algorithm)

### Metric functions
To measure this modularity, different metric functions can be used. The three main ones implemented are listed below. 

#### Modularity
Measures how well a graph is split into communities compared to a random network with the same degree distribution. It rewards edges inside communities and penalizes what you'd expect by chance. If most edges are inside communities, $Q$ is high.  

$$Q = \frac{1}{2m} \sum_{i,j} \Big[ A_{ij} - \frac{k_i k_j}{2m} \Big] \delta(c_i, c_j)$$

where:  
$A_{ij}$ = weight of the edge between nodes $i$ and $j$ (1 if unweighted)  
$k_i$ = degree of node $i$  
$m$ = total number of edges  
$c_i$ = community of node $i$  
$\delta(c_i, c_j) = 1$ if nodes $i$ and $j$ are in the same community, 0 otherwise  

#### Reichardt Bornholdt Potts Model (RB)
RB is like modularity but adds a resolution parameter $\gamma$ to control the size of communities. Larger $\gamma$ favors smaller communities, smaller $\gamma$ favors bigger ones. More or less it's modularity but scalled by $\gamma$. 
$$Q = \sum_{i j} \left( A_{ij} - \gamma \frac{k_i k_j}{2m} \right) \delta(c_i, c_j)
$$

#### Constant Potts Model (CPM) 
CPM also measures community quality with a resolution parameter $\gamma$, but instead of comparing to expected edges, it penalizes every non-edge in the community. This can make it more stable for very small or very dense communtiies. 

$$H = - \sum_{i j} \left( A_{ij} w_{ij} - \gamma \right) \delta(c_i, c_j)
$$
Here, $w_{ij}$ is the weight of the edge (or $1$ if unweighted), and $\gamma$ again the community size. 

### How the implementation works
The main algorithm is pretty simple and takes inspiration from the pseudocode on the [Leiden Algorithm Wikipedia page](https://en.wikipedia.org/wiki/Leiden_algorithm).

```bash
1. Parse edge list from file 
2. Build the CSR graph representation
3. Leiden loop:
    - Run Leiden on current graph
    - Compact partition
    - Aggregate graph (merge current communities into super nodes)
    - Repeat until convergence
4. Generate flamegraph data & create SVG
```
The implementation follows a strategy pattern, there's a `Metric` interface so that different metrics can be tried out easily, which makes evaluation of different graphs simpler.

In the spirit of *no premature optimization*, I've not done many improvements algorithm-wise yet. An obvious first step would be to tackle the local move phase. I think this is right now the major bottleneck since each delta calculation requires `O(E)` for a full graph scan to recompute modularity. 

The main Leiden loop

##### CSR Format
Up to debate if this format was the right choice. It is memory efficient but is also originally intended for read-heavy algorithms, and moving stuff around is quite expensive (and this algorithm moves stuff around a lot). I think ultimately an adjacency list would probably make a little more sense, but CSR is a reasonable enough choice to begin with. 


The main bottleneck however is the delta calculation inside `local_move`

```cpp
while (nodes_moved) {
    shuffle(nodes); 
    for (node : nodes) { // O(V)
         for (neighbor_comm : neighbor_communities) { // O(d_avg)
            delta = metric.delta(node, old, new); // O(E)!
         }
         if (best_delta > 0) move_node(); // O(1)

```
```cpp
double delta(node, old_comm, new_comm, graph, partition) {
    new_partition = partition;
    new_partition[node] = new_comm;
    return quality(graph, new_partition) - quality(graph, partition); // 2×O(E)
}
```
Obviously this is too expensive for large graphs, but focus was to get it done simple and correct first. A straightforward way to adress this would be to keep some sort of community statistics like degree sums and internal edge counts and then recalculate the delta using only the local information about. Theoretically on graphs with much smaller average degree than number of edge this could bring a speedup of 2-3 orders of magnitude. 

Edit: I've since implemented an incremental modularity function which takes `O(deg(v))` instead of `O(E)`. This approach gets progressively faster because of the built up/maintained state which makes the subsequent calculations cheaper. 

### Results & Improvements
Results on the test graphs right now look pretty neat! Takes some postprocessing to "collaps" hierarchy-levels w/o reductions into the same level, but now the output has the desired structure. 

![Example FlameGraph](/images/leiden-flamegraph/leiden-result.svg)

Besides the mentioned algorithmic improvements, there are also some other things that could be done. `refine_merge` is currently more or less a no-op. Originally, this is an optimization step which finds better internal organization, and preserves global community structure which was found in the first phase. Right now we just renumber the internal node Id's so that they are contiguous again. 

Loop detection is another thing, sometimes the graph structure can be such that the algorithm keeps shifting around nodes between two communities if the deltas are the same.

I'm also not sure about the Metric interface. Some of the metrics are stateful, and some stateless. In order  to keep it exchangeable I currently make all metrics use the same const interface. So stateful metrics are kind-of hackish to maintain state but they pretend to be immutable. I guess for production code I would separate stateful/stateless metrics into different interfaces, but for this prototype it's fine as is.

[![GitHub Repo](https://img.shields.io/badge/GitHub-Repo-blue?logo=github)](https://github.com/brtmax/leiden-flamegraph)
### Other metrics
