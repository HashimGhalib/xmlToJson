import fs from "fs";

// Read image as raw binary (Buffer)
export const convertToBinaryData = (file) => {
    const binaryData = fs.readFileSync(file);
    // console.log(binaryData);

    // Convert to base64
    const base64Data = binaryData.toString("base64");
    // console.log("data:image/jpeg;base64," + base64Data);
    return base64Data;
}

// testing
// convertToBinaryData("./biology/2001/question20.jpg")

