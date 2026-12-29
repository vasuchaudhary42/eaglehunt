# Problem pages: how to review one

The rules for a page are in the `dsa-course` skill (`.claude/skills/dsa-course/SKILL.md`): sections 2, 3, 3a, 3b and 4. This file says how to judge. The check sees the form; you judge the meaning.

## Read as the learner
A developer with basic JavaScript opens the page for the first time. Go from top to bottom, without looking at the solution first. Give a mark out of 10 for each part, **before you change anything**:

1. **Problem**: could you solve it from this text alone? Every rule, the output for every special case, ties, what may be changed, the limits.
2. **Examples**: each shows something different; the explanation gives the reason, not only the result.
3. **Hints**: from a question, to the observation, to nearly the method. The first does not give it away.
4. **Animation**: every note says what happened and why, with the real values, and fits the marked line. The picture shows what the note says. The question stands at a real decision and is not answered by the frame before it.
5. **Solution**: `idea` really proves the method. `steps` are enough to write the code. The cost has a reason. The code is what you would write in an interview.
6. **Traps and follow-up**: each trap really gives a wrong answer, a crash or a slow program: run it. The follow-up is true.
7. **Developer questions** (`js/think/`): a real decision, one right option, wrong options that a developer could believe, a reason that is true.

The mark of the page is the lowest part, or half a point more when only one part is weak. 9: nothing on the page is wrong, unclear or missing for this reader. 8: one thing is thin. 7 or less: a false statement, a missing rule, or a reason that proves nothing.

## Fix
Change only what keeps a part below 9. Prove every number and claim you write by running code. Keep the page in agreement with its lesson and its strategy card; if one of those is wrong, report it. Do not add length without need.

## Report
One row per page: the seven marks before, the page mark before and after, what was wrong, what changed. Name faults that a learner would be misled by separately. Say what stays weak and what you did not run.
