import { GoogleGenerativeAI }  from "@google/generative-ai"
// const { GoogleGenerativeAI } = require("@google/generative-ai");
// const input = require('readline-sync');

const prompt = "hii"
async function main() {

  try {
    const genAI = new GoogleGenerativeAI("AIzaSyDrlVI_XEDdJCfTcieNgw2FsANkezcYsp8");
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    // const prompt = input.question("Prompt - ")
    const data = await model.generateContent(prompt);
    const result = data.response.text();
    console.log(result);
    
} catch (error) {
    console.error("Error generating content:", error);
}
}
main();