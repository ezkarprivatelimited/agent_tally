const axios = require("axios");
const fs = require("fs");
const { getAllLedgersXML } = require("./fetchAllLedgers.js");

async function sendXMLToTally() {
  try {
    const xmlBody = getAllLedgersXML().trim();
    const response = await axios({
      method: "POST",
      url: "http://localhost:9000",
      headers: { "Content-Type": "text/xml" },
      data: Buffer.from(xmlBody, "utf-8"),
      transformRequest: x => x,   
      timeout: 10000,
      validateStatus: () => true  
    });
    const outputFile = "tally_response.xml";
    fs.writeFileSync(outputFile, response.data);

    console.log("XML downloaded:", outputFile);

  } catch (err) {
    console.error("Error communicating with Tally:", err.message);
  }
}

sendXMLToTally();
