// const fs = require("fs");
// const { parseStringPromise } = require("xml2js");

import fs from "fs"
import { parseStringPromise } from "xml2js"
// import { convertToBinaryData } from "./binary.js";


async function xmlToJson(xmlFile, jsonFile) {
  try {
    const xmlData = fs.readFileSync(xmlFile, "utf8");

    // Parse XML
    const result = await parseStringPromise(xmlData, { explicitArray: false });
    const questionsObject = result.paper.question ;

    // confirm if it is an array of object when explicitArray is false
    const questionsArray = Array.isArray(questionsObject) ? questionsObject : [questionsObject];

    // Convert into my custom format / clean JSON structure
    const questions = questionsArray.map((q) => {
      // Question
      const question = q._
                        .replace(/<(img|p)[^>]*>/g, "").replace(/<br\s*\/?>/g, "")
                        .replace(/\r?\n/g, "").replace(/\s+/g, " ")
                        .replace(/<[/]?(sup|sub|strong|b|u|p\s?)>/g, "")
                        .replace(/\.$/, "").trim() 
      
      // options in array
      const rawOptions = [
        q.$.optionA,
        q.$.optionB,
        q.$.optionC,
        q.$.optionD,
      ];

      const options = rawOptions
        .filter(Boolean) // remove null/undefined
        .map((opt) =>
          opt
            .replace(/\.$/, "")
            .replace(/\r?\n/g, " ")
            .replace(/\s+/g, " ")
            .replace(/<[/]?sup>/g, "")
            .replace(/<[/]?(sup|sub|b|u|p\s?)>/g, "")
            .trim()
        );

        // Get the actual answer text
      const answerLetter = q.$.answer?.trim(); // e.g. "A"
      const answerIndex =
        answerLetter && ["A", "B", "C", "D"].includes(answerLetter)
          ? ["A", "B", "C", "D"].indexOf(answerLetter)
          : -1;
      const answer =
        answerIndex !== -1 && options[answerIndex] ? options[answerIndex] : null;

      // const options =  
      //   {
      //     A:  q.$.optionA ? q.$.optionA.replace(/\.$/, "").replace(/\r?\n/g, " ").replace(/\s+/g, " ").replace(/<[/]?sup>/g, "").trim() : null,
      //     B:  q.$.optionB ? q.$.optionB.replace(/\.$/, "").replace(/\r?\n/g, " ").replace(/\s+/g, " ").replace(/<[/]?sup>/g, "").trim() : null,
      //     C:  q.$.optionC ? q.$.optionC.replace(/\.$/, "").replace(/\r?\n/g, " ").replace(/\s+/g, " ").replace(/<[/]?sup>/g, "").trim() : null,
      //     D:  q.$.optionD ? q.$.optionD.replace(/\.$/, "").replace(/\r?\n/g, " ").replace(/\s+/g, " ").replace(/<[/]?sup>/g, "").trim() : null,
      //   };
       
      // image src
      const srcMatch = q._.match(/src="([^"]+)"/);

      const imagePath = srcMatch ? srcMatch[1].replace(/file:\/\/\/C:\/MSCBTTest\/resources/, "") : null;

      // setInstruction
      const sectInstruction = q.$.sectInstruction
                                .replace(/\r?\n/g, " ")
                                .replace(/\s+/g, " ").trim()

      return (
        {
          // id: q.$.number, // attribute
          number: q.$.number,
          question: question,
          options: options, // options
          answer: answer,
          hasPassage: q.$.hasPassage,
          image: imagePath, // image path
          // image: q._?.includes("src=") ? (q._.match(/biology\/2001\/question\d+\.jpg/)[0] || null) : null,
          sectInstruction: sectInstruction,
          sectValue: q.$.sectValue
        }
    )
  });

    console.log(questions);

    // write it to json file
    if (xmlFile) {
      fs.writeFileSync(jsonFile, JSON.stringify(questions, null, 2));
      console.log(`Converted ${xmlFile} to ${jsonFile}`);
    }
  } catch (err) {
    console.error("Error converting XML to JSON:", err.message);
  }
}

//Run
for (let i=2000; i<=2017; i++) {
  // JAMB 
    // let xml = `jamb/physics/physics${i}.xml`, Json = `jsonQuestions/jamb/physics/physics${i}.json`;

  // NECO 

    // let xml = `neco/biology/biology${i}.xml`, Json = `jsonQuestions/neco/biology/biology${i}.json`;
    // let xml = `neco/chemistry/chemistry${i}.xml`, Json = `jsonQuestions/neco/chemistry/chemistry${i}.json`;
    // let xml = `neco/commerce/commerce${i}.xml`, Json = `jsonQuestions/neco/commerce/commerce${i}.json`;
    // let xml = `neco/economics/economics${i}.xml`, Json = `jsonQuestions/neco/economics/economics${i}.json`;
    // let xml = `neco/government/government${i}.xml`, Json = `jsonQuestions/neco/government/government${i}.json`;
    // let xml = `neco/mathematics/mathematics${i}.xml`, Json = `jsonQuestions/neco/mathematics/mathematics${i}.json`;
    // let xml = `neco/physics/physics${i}.xml`, Json = `jsonQuestions/neco/physics/physics${i}.json`;


  // WAEC 

    // let xml = `waec/accounting/accounting${i}.xml`, Json = `jsonQuestions/waec/accounting/accounting${i}.json`;
    // let xml = `waec/agric/agric${i}.xml`, Json = `jsonQuestions/waec/agric/agric${i}.json`;
    // let xml = `waec/biology/biology${i}.xml`, Json = `jsonQuestions/waec/biology/biology${i}.json`;
    // let xml = `waec/chemistry/chemistry${i}.xml`, Json = `jsonQuestions/waec/chemistry/chemistry${i}.json`;
    // let xml = `waec/commerce/commerce${i}.xml`, Json = `jsonQuestions/waec/commerce/commerce${i}.json`;
    // let xml = `waec/crs/crs${i}.xml`, Json = `jsonQuestions/waec/crs/crs${i}.json`;
    // let xml = `waec/economics/economics${i}.xml`, Json = `jsonQuestions/waec/economics/economics${i}.json`;
    // let xml = `waec/english/english${i}.xml`, Json = `jsonQuestions/waec/english/english${i}.json`;
    // let xml = `waec/geography/geography${i}.xml`, Json = `jsonQuestions/waec/geography/geography${i}.json`;
    // let xml = `waec/government/government${i}.xml`, Json = `jsonQuestions/waec/government/government${i}.json`;
    // let xml = `waec/literature/literature${i}.xml`, Json = `jsonQuestions/waec/literature/literature${i}.json`;
    // let xml = `waec/mathematics/mathematics${i}.xml`, Json = `jsonQuestions/waec/mathematics/mathematics${i}.json`;
    // let xml = `waec/physics/physics${i}.xml`, Json = `jsonQuestions/waec/physics/physics${i}.json`;
    
    xmlToJson(xml, Json)

}


