/* =====================================================================
   CREATORS.JS  ·  EVERY CREATOR CARD LIVES HERE
   ---------------------------------------------------------------------
   TO ADD A CREATOR:
   1. Put two pictures in the creators/images folder: one of their
      character and one of them.
   2. Copy the blank card below and paste it above the "];" line.
   3. Fill in the words between the quote marks. Keep the commas.
   Leave anything you don't have as "" and the card will skip it.

    {
      character: "",
      characterImage: "images/theirname-character.jpg",
      job: "",
      police: "",
      ems: "",
      mc: "",
      gang: "",
      hangout: "",
      alsoPlays: [ ["Name", "job"] ],

      handle: "",
      creatorImage: "images/theirname-creator.jpg",
      bio: "",
      schedule: "",
      platform: "Twitch",
      gold: false,
      links: [ ["Twitch", "https://twitch.tv/theirname"] ]
    },

   character side = the front.  creator side = the back.
   police, ems, mc, gang = the name and their rank, like "LSPD, Officer"
              or "Loyal Bloodline MC, Prospect". Whatever you fill in
              also makes the tag on the front and the filter button.
              Leave all four as "" and they show as Civilian.
              Only list what's already public in the city. Leave out
              undercover cops, secret members and anything unrevealed.
   alsoPlays = their other characters. Use [] if there aren't any.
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
      character: "Allie Darling",
      characterImage: "images/mjheart-character.jpg",
      job: "Owner of Wednesdays",
      police: "",
      ems: "",
      mc: "Loyal Bloodline MC, Prospect",
      gang: "",
      hangout: "Wednesdays",
      alsoPlays: [ ["Margo Blake", "real estate"], ["Scarlet Rae Delacroix", "police"] ],

      handle: "mjheart",
      creatorImage: "images/mjheart-creator.jpg",
      bio: "Warm, neurodivergent-friendly variety stream with a whole lot of roleplay.",
      schedule: "Wednesdays, around 7:30 PM ET",
      platform: "Twitch",
      gold: false,
      links: [
        ["Twitch", "https://twitch.tv/mjheart"],
        ["YouTube", "https://www.youtube.com/@heymjheart"],
        ["Characters", "../"]
      ]
    },

];
