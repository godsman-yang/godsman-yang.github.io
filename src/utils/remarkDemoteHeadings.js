/**
 * 본문에 `#` 제목(h1)이 있으면 본문 제목을 모두 한 단계씩 낮춥니다.
 * 글 제목이 페이지의 유일한 h1이 되고, `#`로 나눈 절도 목차에 나옵니다.
 */
export function remarkDemoteHeadings() {
  return tree => {
    const headings = tree.children.filter(node => node.type === "heading");
    if (!headings.some(node => node.depth === 1)) return;
    for (const node of headings) node.depth = Math.min(node.depth + 1, 6);
  };
}
