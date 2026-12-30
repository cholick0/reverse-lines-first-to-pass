# reverse-lines-first-to-pass

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/cholick0/reverse-lines-first-to-pass/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/cholick0/reverse-lines-first-to-pass/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the make.fun bounty "First to pass: reverse the lines of a file".

`main.ts` is a Node 22 program that writes a text file's lines in reverse
order, byte for byte. Only LF ends a line; CR, BOM, NUL and every other
byte stay inside their line exactly as read. A trailing LF ends the last
line (no extra empty line follows), a last line without LF gains one in
the output, and an empty input produces empty output.

Run it with an input path to write the answer to standard output:

```sh
node main.ts input.txt
```

With no argument it reads the only `.in` file in `/input` and writes
`/output/<id>.out`, as the make.fun grader expects.
