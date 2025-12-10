spawn different sub agents to get the job done. 

you can run these in parallel or sequentially. parallel if they do not overlap each other. sequential if they do.

ensure you provided these subagents with enough context to get the job done.

Then once ready,

come up with a plan to test the code you created. also come up with a plan to review this code that's working against the original plan you created.

use the playwright mcp to open up non headless browser instances and click/type/test all the stuff that needs to be tested.

then come up with a report of how things are working and what things need to be fixed.

then use subagents to fix these issues.

read the .claude/commands/subagents.md file for this and use the info in here.

after they fixes complete, rerun the test-review.md file (this file to ensure stuff has been fixed roperly)

itearte this process as many times as needed to ensure this is production-ready and ready to be tested