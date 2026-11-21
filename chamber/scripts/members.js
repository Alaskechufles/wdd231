// Shared members data, used by the Home (spotlights) and Directory pages

const membersUrl = "data/members.json";

// Membership levels used in members.json (1 = member, 2 = silver, 3 = gold)
const membershipLevels = {
  1: "Member",
  2: "Silver Member",
  3: "Gold Member"
};

/* Fetch the members list from the JSON file */
async function getMembers() {
  const response = await fetch(membersUrl);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json();
  return data.members;
}
