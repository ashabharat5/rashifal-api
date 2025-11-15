
import fetch from 'node-fetch';
import * as cheerio from 'cheerio';

export default async function handler(req, res) {
  try {
    const url = "https://m.astrosage.com/rashifal/daily-horoscope.asp";
    const response = await fetch(url);
    const html = await response.text();
    const $ = cheerio.load(html);

    const data = {};
    $(".rasiBox").each((i, el) => {
      const title = $(el).find("h2").text().trim();
      const desc = $(el).find("p").text().trim();
      data[title] = desc;
    });

    res.status(200).json({
      status: "success",
      updated: new Date().toISOString(),
      rashifal: data
    });

  } catch (e) {
    res.status(500).json({ error: "Error fetching rashifal", details: e.toString() });
  }
}
