// 올리 졸업 계산기의 들머리. 계산기 본체는 ../engine에 있고 묶인 코드라 읽을 필요가 없다. 쓰는 법은 아래가 전부다.
import { readFileSync } from 'node:fs'
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const usage = `쓰는 법
  node olli.mjs --학과 경영학과 --학번 2023 [옵션] <<'END'
  2023-1: 과목 B+, 과목 A0
  2026-2: 과목, 과목
  END
학생이 적은 글, 표, 성적표나 스누지니에서 복사한 글을 그대로 넣는다. 글 대신 --파일 경로 도 된다.

옵션
  --생명존중교육                 들었다고 했을 때
  --외국어 "과목, 과목"          외국어로 들은 강좌
  --갖춘것 "공인영어 성적 세 가지"  이미 갖춘 졸업 조건
  --세부전공 이름                 자유전공학부는 고른 전공
  --이번학기 2026-2              적지 않으면 오늘 날짜로 정한다
  --예시                         과목 없이 가상 학생으로 보기
  --자세히                       모든 값을 JSON으로

앞 계산을 이어서 (과목을 다시 넣지 않는다)
  node olli.mjs --앞 번호 --더하기 "2026-2 테니스초급"
  node olli.mjs --앞 번호 --빼기 "소비자행동"
  node olli.mjs --앞 번호 --옮기기 "소비자행동 2027-1"
  node olli.mjs --앞 번호 --고치기 "적은 이름=맞는 이름이나 번호"`

if (Number(process.versions.node.split('.')[0]) < 20) {
  console.log('Node.js 20 이상이 필요해요. 지금은 ' + process.versions.node + '이에요.')
  process.exitCode = 1
} else {
  const { main } = await import('../engine/main.mjs'), here = fileURLToPath(import.meta.url), near = relative(process.cwd(), here)
  await main(process.argv.slice(2), near.startsWith('..') ? here : near, () => readFileSync(new URL('../references/example.json', import.meta.url), 'utf8'), usage)
}
