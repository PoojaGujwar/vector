import { createWithEqualityFn } from "zustand/traditional";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

export const useStore = createWithEqualityFn(
  (set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},

    getNodeID: (type) => {
      const newIDs = { ...get().nodeIDs };
      newIDs[type] = (newIDs[type] || 0) + 1;
      set({ nodeIDs: newIDs });
      return `${type}-${newIDs[type]}`;
    },

    addNode: (node) => {
      set({ nodes: [...get().nodes, node] });
    },

    onNodesChange: (changes) => {
      set({ nodes: applyNodeChanges(changes, get().nodes) });
    },

    onEdgesChange: (changes) => {
      set({ edges: applyEdgeChanges(changes, get().edges) });
    },

    onConnect: (params) => {
  console.log(params);

  set({
    edges: addEdge(
      {
        ...params,
        data: { variable: "poo" }, // later derive from text
      },
      get().edges
    ),
  });
}
updateNodeValue: (id, value) => {
  set({
    nodes: get().nodes.map((n) =>
      n.id === id ? { ...n, data: { ...n.data, value } } : n
    ),
  });
},

  }),
  Object.is

);
