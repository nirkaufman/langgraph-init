import {MessagesAnnotation, StateGraph} from "@langchain/langgraph";
import { RunnableConfig } from "@langchain/core/runnables";

const callModel = async (state: typeof MessagesAnnotation.State, _config: RunnableConfig,
): Promise<typeof MessagesAnnotation.Update> => {
  console.log('Graph current state', state);

  return {
    messages: [
      {
        role: "assistant",
        content: `Hello LangGraph!`,
      },
    ],
  };
};


export const route = (state: typeof MessagesAnnotation.State,): "__end__" | "callModel" => {

  if (state.messages.length > 0) {
    return "__end__";
  }

  return "callModel";
};


const builder = new StateGraph(MessagesAnnotation)
  .addNode("callModel", callModel)
  .addEdge("__start__", "callModel")
  .addConditionalEdges("callModel", route)

export const graph = builder.compile();

graph.name = "New Agent";
