import { createAgent } from 'langchain';
import { ChatOllama } from "@langchain/ollama";
import fs from 'fs-extra';

const ollama = new ChatOllama({
    model: 'gemma3:4B',
    temperature: 0.8,
});

const model = createAgent({
    model: ollama,
    tools: [],
});

// const run = async() => {
//     try {
//         let response = await model.invoke({
//             messages: "ind vs pak result feb 15, 2026",
//         });
        
//         console.log(response.messages[1].content);

//     } catch (e) {
//         console.log(e);
//     }
// }
const run = async () => {
  try {

    const userInput = "Explain what AI agents are";

    let response = await model.invoke({
      messages: [
        { role: "user", content: userInput }
      ]
    });

    const output = response.messages[0].content;

    console.log(output);

    await fs.writeFile("output.txt", output);

  } catch (e) {
    console.log(e);
  }
};
run();