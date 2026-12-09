/* =====================================================================
   SAM WIDGET: talk to (or type to) Sam, the AI receptionist, in the browser
   ---------------------------------------------------------------------
   What this file does:
     It adds a floating "Talk to Sam" button to the bottom-right corner
     of the page. Visitors can tap it to TALK to Sam through their
     computer's microphone, or TYPE to Sam in a chat box. It's the same
     Sam that answers 0495 102 009, so one script, one bill.


   Which pages use it:
     Any page that has this line near the bottom, before </body>:
       <script src="js/sam-widget.js"></script>      (home page)
       <script src="../js/sam-widget.js"></script>   (pages in a folder)
     Delete that line from a page to remove the button from that page.

   ---------------------------------------------------------------------
   HOW TO SWITCH IT ON (one-time, about 5 minutes)
     1. Log in to dashboard.vapi.ai and open "API Keys".
     2. Under "Public API Keys" click "Add Key" and fill in:
          Name:               alt108 website
          Allowed Origins:    https://alt108.com
                              https://www.alt108.com
          Allowed Assistants: Sam
        Then click "Create Public Token" and copy the key.
        The two restrictions are the lock on the door: the key then only
        works on your website and only for Sam, so nobody can copy it
        onto their own site and use up your call minutes.
     3. Go to "Assistants", open Sam, and copy the Assistant ID
        (a long code like 1a2b3c4d-....). It's near the top of the page.
     4. Paste both values below, between the quotes, replacing the
        YOUR_... words. Save, commit, and Cloudflare publishes it.

   WARNING: only ever paste the PUBLIC key here. Anyone can read this
   file in their browser, and the public key is made for that. The
   PRIVATE key is like the key to your office: if it leaked, someone
   could change Sam or run up your bill.

   While the YOUR_... placeholders are still here, the button stays
   hidden, so the live site never shows a broken button.
   ===================================================================== */


/* ---------- SETTINGS YOU MAY WANT TO CHANGE ---------- */

// 1. Your Vapi PUBLIC key (paste between the quotes)
const SAM_PUBLIC_KEY = "543652c7-675f-4fe3-a13d-3a8b42af48a4";

// 2. Sam's Assistant ID from the Vapi dashboard (paste between the quotes)
const SAM_ASSISTANT_ID = "d5db17b9-ec38-479e-9fb2-828220efbf42";

// 3. How the button looks and what it says.
//    Each line is "setting name": "value". Change the value only.
const SAM_SETTINGS = {
  "mode": "hybrid",                 // "hybrid" = talk OR type. Use "voice" for talk only, "chat" for type only
  "theme": "light",                 // "light" or "dark"
  "position": "bottom-right",       // "bottom-right", "bottom-left", "top-right" or "top-left"
  "size": "full",                   // "tiny", "compact" or "full"
  "main-label": "Talk to Sam",      // the heading on the widget
  "start-button-text": "Talk to Sam",
  "end-button-text": "End call",
  "accent-color": "#FF5A1F",        // alt108 orange (same as --orange in css/style.css)
  "empty-chat-message": "Hi, I'm Sam, alt108's AI receptionist. Ask me anything.",
  "empty-voice-message": "Tap the button and start talking. Your browser will ask to use your microphone."
};


/* ---------- THE PART THAT DOES THE WORK (no need to edit) ---------- */

// Step 1: stop here if the keys haven't been pasted in yet.
// (.startsWith checks if the text still begins with "YOUR_")
const samKeysFilledIn =
  !SAM_PUBLIC_KEY.startsWith("YOUR_") && !SAM_ASSISTANT_ID.startsWith("YOUR_");

if (samKeysFilledIn) {

  // Step 2: build the <vapi-widget> tag that Vapi's instructions show,
  // and fill in its settings. This is the same as writing
  //   <vapi-widget public-key="..." assistant-id="..." mode="hybrid" ...>
  // by hand, but kept in one place so every page gets the same button.
  const widget = document.createElement("vapi-widget");
  widget.setAttribute("public-key", SAM_PUBLIC_KEY);
  widget.setAttribute("assistant-id", SAM_ASSISTANT_ID);
  for (const [name, value] of Object.entries(SAM_SETTINGS)) {
    widget.setAttribute(name, value);
  }
  document.body.appendChild(widget);   // put it on the page

  // Step 3: load Vapi's own code, which turns that tag into the
  // floating button. "async" means the rest of the page doesn't wait for it.
  const vapiScript = document.createElement("script");
  vapiScript.src = "https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js";
  vapiScript.async = true;
  document.body.appendChild(vapiScript);

  // Step 4: show any text on the page that mentions the button
  // (for example the hint on the receptionist demo page). Those bits of
  // text have the class "sam-widget-hint" and start hidden.
  document.querySelectorAll(".sam-widget-hint").forEach(el => (el.hidden = false));
}


/* ---------- "CHAT WITH SAM NOW" BUTTONS (no need to edit) ----------
   Any link or button on a page with  data-open-sam  in its tag opens
   the Sam widget, as if the visitor had tapped the floating button.
   Example:  <a href="receptionist/" data-open-sam>Chat with Sam now</a>
   If the widget isn't on the page (keys missing, or Vapi is down), the
   link just works as a normal link, so nothing ever looks broken. */
document.querySelectorAll("[data-open-sam]").forEach(link => {
  link.addEventListener("click", (event) => {
    // The floating button Vapi draws is the clickable box inside <vapi-widget>
    const samButton = document.querySelector('vapi-widget [style*="cursor: pointer"]');
    if (!samButton) return;      // no widget: let the link do its normal job
    event.preventDefault();      // widget found: stay on this page...
    samButton.click();           // ...and open Sam
  });
});
