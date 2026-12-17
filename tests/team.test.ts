import { describe, expect, it } from "vitest";
import { DEFAULT_CONTENT } from "@/lib/content/defaults";
import { initials, memberPhoto, photoSlug, visibleMembers } from "@/lib/team";

const team = DEFAULT_CONTENT.team;

describe("team", () => {
  it("makes initials from first and last name", () => {
    expect(initials("Abhijit Dehury")).toBe("AD");
    expect(initials("Priyanshu")).toBe("P");
    expect(initials("  shreya  prakash ")).toBe("SP");
  });

  it("lists every member once", () => {
    const names = team.members.map((m) => m.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("shows all 16 built-in members", () => {
    expect(visibleMembers(team)).toHaveLength(16);
  });

  it("hides members who are switched off or whose group was removed", () => {
    const edited = {
      ...team,
      groups: team.groups.filter((g) => g.name !== "Anchors"),
      members: team.members.map((m, i) => (i === 0 ? { ...m, visible: false } : m)),
    };
    // 16 minus 1 hidden founder minus 3 anchors.
    expect(visibleMembers(edited)).toHaveLength(12);
  });
});

describe("team photos", () => {
  const member = { name: "P. Sonali Patra", role: "", group: "Media", photo: "", link: "", visible: true };

  it("makes file names from names", () => {
    expect(photoSlug("P. Sonali Patra")).toBe("p-sonali-patra");
    expect(photoSlug("  Abhijit  Dehury ")).toBe("abhijit-dehury");
  });

  it("uses the saved file, else nothing", () => {
    expect(memberPhoto(member, { "p-sonali-patra": "/profile-picture/p-sonali-patra.jpg" })).toBe("/profile-picture/p-sonali-patra.jpg");
    expect(memberPhoto(member, {})).toBe("");
  });

  it("prefers a photo set on the member", () => {
    expect(memberPhoto({ ...member, photo: "/x.png" }, { "p-sonali-patra": "/y.jpg" })).toBe("/x.png");
  });

  it("includes Nikita Maharana in the Tech team", () => {
    const nikita = team.members.find((m) => m.name === "Nikita Maharana");
    expect(nikita?.group).toBe("Tech");
    expect(nikita?.role).toBe("Developer");
    expect(memberPhoto(nikita!, {})).toBe("/nikita-maharana.jpeg");
    expect(nikita?.bio).toContain("Develops");
  });
});

describe("Tech team order", () => {
  it("starts with Pratikhya, Subham, Nikita Maharana, Dibyakant, and Shreya", () => {
    const techNames = team.members
      .filter((m) => m.group === "Tech")
      .map((m) => m.name);

    expect(techNames.slice(0, 5)).toEqual([
      "Pratikhya Sahoo",
      "Subham Choudhury",
      "Nikita Maharana",
      "Dibyakant Pradhan",
      "Shreya Samanta",
    ]);
  });

  it("uses the existing portraits for Subham and Dibyakant", () => {
    const subham = team.members.find((m) => m.name === "Subham Choudhury");
    const dibyakant = team.members.find((m) => m.name === "Dibyakant Pradhan");

    expect(subham?.photo).toBe("/profile-picture/shubham-choudhury.jpeg");
    expect(dibyakant?.photo).toBe("/profile-picture/divyakant-pradhan.jpeg");
  });

  it("uses the corrected Tech Team designations", () => {
    expect(team.members.find((m) => m.name === "Pratikhya Sahoo")?.role).toBe("Developer");
    expect(team.members.find((m) => m.name === "Shreya Samanta")?.role).toBe("QA Tester");
  });
});

describe("Media team names", () => {
  it("lists Subhaprakash Das with the initials SD", () => {
    const m = team.members.find((x) => x.name === "Subhaprakash Das");
    expect(m?.group).toBe("Media");
    expect(initials("Subhaprakash Das")).toBe("SD");
    expect(team.members.some((x) => /^Subha Prakash$|^Shubham Prakash$/.test(x.name))).toBe(false);
  });
});
