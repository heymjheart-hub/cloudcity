/* =====================================================================
   CREATORS.JS  ·  EVERY CREATOR CARD LIVES HERE
   ---------------------------------------------------------------------
   TO ADD A CREATOR:
   1. Put their picture in the creators/images folder.
   2. Copy the blank card below and paste it above the "];" line.
   3. Fill in the words between the quote marks. Keep the commas.
   Leave anything you don't have as "" and the card will skip it.

    {
      handle: "",
      character: "",
      role: "",
      platform: "Twitch",
      gold: false,
      image: "images/theirname.jpg",
      bio: "",
      schedule: "",
      since: "",
      spot: "",
      links: [ ["Twitch", "https://twitch.tv/theirname"] ]
    },

   platform = Twitch, YouTube, TikTok or Kick (makes the filter buttons)
   gold     = true gives the card a gold border and a star
   Each creator can share their own card: add # and their handle to the
   page link, like  .../creators/#mjheart
   ===================================================================== */

window.DISCORD = "https://discord.gg/jAxzkJy3FX";

// How many cards to show in total. Empty spots show as "Slot open".
window.TOTAL_SLOTS = 8;

window.CREATORS = [

    {
      handle: "mjheart",
      character: "Allie Darling",
      role: "Owner of Wednesdays",
      platform: "Twitch",
      gold: false,
      image: "images/mjheart.jpg",
      bio: "Warm, neurodivergent-friendly variety stream with a whole lot of roleplay. Also plays Margo Blake and Scarlet Rae Delacroix.",
      schedule: "Wednesdays, around 7:30 PM ET",
      since: "",
      spot: "Wednesdays",
      links: [
        ["Twitch", "https://twitch.tv/mjheart"],
        ["YouTube", "https://www.youtube.com/@heymjheart"],
        ["Characters", "../"]
      ]
    },

];
