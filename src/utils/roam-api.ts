// Utilities for reading data from the Roam Research graph

export function getCurrentPageUid(): string | null {
  return window.roamAlphaAPI?.ui?.mainWindow?.getOpenPageOrBlockUid() || null;
}

export function getPageTitleByUid(uid: string): string | null {
  const result = window.roamAlphaAPI.q(
    `[:find ?title :where [?e :block/uid "${uid}"] [?e :node/title ?title]]`
  );
  return result?.[0]?.[0] as string || null;
}

export function getBlockStringByUid(uid: string): string | null {
  const result = window.roamAlphaAPI.q(
    `[:find ?s :where [?e :block/uid "${uid}"] [?e :block/string ?s]]`
  );
  return result?.[0]?.[0] as string || null;
}

export function getPageUidByTitle(title: string): string | null {
  const result = window.roamAlphaAPI.q(
    `[:find ?uid :where [?e :node/title "${title}"] [?e :block/uid ?uid]]`
  );
  return result?.[0]?.[0] as string || null;
}

export function getBlockChildren(uid: string): Array<{ uid: string; string: string; order: number }> {
  const result = window.roamAlphaAPI.q(
    `[:find ?child-uid ?child-str ?child-order
      :where
      [?parent :block/uid "${uid}"]
      [?parent :block/children ?child]
      [?child :block/uid ?child-uid]
      [?child :block/string ?child-str]
      [?child :block/order ?child-order]]`
  );
  return (result || [])
    .map((r: any[]) => ({ uid: r[0], string: r[1], order: r[2] }))
    .sort((a: any, b: any) => a.order - b.order);
}

export function getFullPageContent(uid: string, maxDepth: number = 5): string {
  const title = getPageTitleByUid(uid);
  const blockStr = getBlockStringByUid(uid);
  const lines: string[] = [];

  if (title) {
    lines.push(`# ${title}`);
  } else if (blockStr) {
    lines.push(blockStr);
  }

  function addChildren(parentUid: string, depth: number, indent: number) {
    if (depth > maxDepth) return;
    const children = getBlockChildren(parentUid);
    for (const child of children) {
      const prefix = "  ".repeat(indent);
      lines.push(`${prefix}- ${child.string}`);
      addChildren(child.uid, depth + 1, indent + 1);
    }
  }

  addChildren(uid, 0, 0);
  return lines.join("\n");
}

export function getFocusedBlockUid(): string | null {
  const focused = window.roamAlphaAPI?.ui?.getFocusedBlock();
  return focused?.["block-uid"] || null;
}

export function getLinkedReferences(title: string): Array<{ uid: string; string: string }> {
  const result = window.roamAlphaAPI.q(
    `[:find ?ref-uid ?ref-str
      :where
      [?page :node/title "${title}"]
      [?ref :block/refs ?page]
      [?ref :block/uid ?ref-uid]
      [?ref :block/string ?ref-str]]`
  );
  return (result || []).map((r: any[]) => ({ uid: r[0], string: r[1] }));
}

export async function createBlockOnPage(
  parentUid: string,
  content: string,
  order: number | "last" = "last"
): Promise<string> {
  const uid = window.roamAlphaAPI.util.generateUID();
  await window.roamAlphaAPI.createBlock({
    location: { "parent-uid": parentUid, order },
    block: { string: content, uid },
  });
  return uid;
}

export function getDailyNotePage(): string | null {
  const today = new Date();
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const month = months[today.getMonth()];
  const day = today.getDate();
  const year = today.getFullYear();
  const suffix =
    day === 1 || day === 21 || day === 31 ? "st" :
    day === 2 || day === 22 ? "nd" :
    day === 3 || day === 23 ? "rd" : "th";
  const title = `${month} ${day}${suffix}, ${year}`;
  return getPageUidByTitle(title);
}
