# Byzantine Generals — An Aouf Learning Game

## What is the Byzantine Generals Problem?

Imagine several generals camped around a castle. They need to act together. If some attack while others hold, the plan fails. The generals can communicate only by sending messages, and some of them may lie. **How can the honest generals reach the same decision when they may receive different orders?**

Suppose a general sends Sara a signed **Attack** order and sends Omar a signed **Hold** order. Both students honestly report what they received. Both signatures can be genuine. Sending conflicting messages to different participants is called **equivocation**. Even after checking who signed each message, Sara and Omar still need a shared rule for deciding how to act.

This is a problem of **distributed consensus**. Each general represents a computer, or **node**, with its own view of the network. Under the conditions a consensus protocol is designed for, honest nodes should eventually reach the same decision. If all honest nodes start with the same choice, the protocol should preserve it.

## What does the game teach?

Aouf built this English and Arabic classroom game to help students practise the first part of that problem: **deciding which messages they can count**.

- **Protocol rules.** Everyone uses the same checklist. A general can send a valid **Hold** order even when every other general says **Attack**. Disagreement alone is no reason to flag a sender.
- **Verification and authentication.** Students inspect the command, its format and the sender’s signature. Comparing a written name introduces the idea of checking authorship. In a real system, a digital signature is verified with a public key.
- **Voting after validation.** Suppose six messages say **Attack** and four say **Hold**. If three Attack messages have invalid signatures and the rest are valid, the final tally is **3 Attack, 4 Hold**. The council should **Hold**.

One player can inspect all ten messages in this game, and each malicious sender leaves a visible rule violation. The original problem goes further: honest participants must agree even when each sees only the messages delivered to their own camp.

## How to play

1. **Read the round rules.** The panel beside the castle map specifies the paper color, ink color, order text size, permitted commands, signature format and line order.
2. **Choose a tower.** Open its general’s message. Check each detail against the rules and compare the signature with the name of that tower’s general.
3. **Approve or flag the message.** Inspect all ten towers. The number of malicious generals stays hidden. You can revisit a tower and change your verdict before voting.
4. **Make the final decision.** Open **Final decision**, count the valid orders and choose **Attack** or **Hold**.
5. **Review the evidence.** The council report shows the valid tally, scores your verdicts and explains each malicious sender’s violation.

Choose **New round** for ten fresh names, randomly assigned hidden roles and new message rules. Choose **العربية** to play in Arabic.

## Run the game

Open `index.html` in a modern browser. Keep the JavaScript files, stylesheet and `assets` folder together. The downloaded game works offline without installation or an account.

## For educators

After the round, return to Sara and Omar. Ask each student to imagine seeing just one of the two signed orders. **What evidence would they need to share to discover the contradiction? What rule could help them decide together afterward?**

For a Bitcoin workshop, connect this exercise to independent verification. Bitcoin nodes check blocks against shared rules. The castle game counts valid orders as votes. Bitcoin nodes select the valid chain with the most accumulated proof of work.

## Support Aouf

Bitcoin donations help Aouf provide free education in Gaza. The game footer includes Aouf’s **Lightning** and **on-chain Bitcoin** addresses, with a copy button for each.
