# Submission Summary

## Track Chosen
<!-- Mark your choice with [x] -->
- [x] Backend Only
- [ ] Frontend Only
- [ ] Full-Stack (Both)

## GitHub Copilot Usage Summary
<!-- Describe how you used AI throughout the test. Be specific about when and how you leveraged AI tools. -->

- Initially I asked to go through the Backend folder and check the cod structure, and install joi for validation and then create crud apis with proper validations with only id, title, description, createdAt and updatedAt. 
- Then I asked AI to add few more fields like status, priority, dueDate.
- Then I ask AI to add filters to the get all task api like searching, sorting, also priority = hight |low| meddium and same with status.
- Then got the new instrudtions to implement
- As I had already implemented sorting with dueDate , also added validation messgaes already just then ask AI to do that if priority is high the dueDate must be within 7 days
- Then added morgan logger to log the api request
- Then did the task editable or not if task is marked as done. I have kept it as not editable.

## Key Prompts Used
<!-- List 3-5 important prompts you used with your AI assistant -->

1. I want to create a task management system backend here what all requiremnets are that are : 
I need to create api following the proper code structure as in #file:backend  folder. 
we don't need any data base we will store the data in memory data storage.
also proper validations like proper respnse structure then also use joi validator to validate the request. also we will need proper error handling.

this is the basic idea of the system so what you have to do  first is that lets install all the dependencies required. and then we will start with create task api. in create task api take tilte description . also we will store that with id created and updated at so that we can edit it easily
2. this things works good but now the thing can task have many other data like status of the task priority of that task due date for that task etc now we should add those as well in both interfaces and validatin files 
3. now in the get all task api lets add filters in this like  priority asc or desc the a specific priority then search string then a specific status. also add it specific validations as well
4. [METHOD] /endpoint - Execution time: Xms
now we need loging of the request in the server in the above format and we can integrate third -party logging package like morgan, winston-expressthem added
5. now if the task is marked as completed then we should not allow it to be editable. we should return a proper message for that

## Design Decisions (optional)
<!-- Explain key architectural or implementation decisions you made and why -->

- **Decision 1:** [e.g., "Used a singleton service for in-memory task storage"]
  - **Reasoning:** [e.g., "To maintain state consistency across API calls without a database"]

- **Decision 2:** [e.g., "Implemented reactive forms instead of template-driven"]
  - **Reasoning:** [e.g., "Better type safety and validation control"]

- **Decision 3:** 
  - **Reasoning:** 

## Challenges Faced
<!-- Optional: Describe any challenges encountered and how you overcame them -->

[Write your response here]

## Time Breakdown
<!-- Optional: Approximate time spent on each phase -->

- Planning & Setup: [X minutes]
- Core Implementation: [X minutes]
- Testing & Debugging: [X minutes]
- Additional Requirements (30-min mark): [X minutes]
- Additional Requirements (45-min mark): [X minutes]
- Optional Challenge (if attempted): [X minutes]

## Optional Challenge
<!-- If you attempted an optional challenge, specify which one -->

- [ ] Not Attempted
- [ ] Option 1: Request Logging Middleware
- [ ] Option 2: API Pagination
- [ ] Option 3: Advanced Validation
- [ ] Option 4: Task Filtering & Search
- [ ] Option 5: Form Validation & UX
- [ ] Option 6: Drag-and-Drop Task Reordering
- [ ] Option 7: Local Storage / Offline Support
- [ ] Option 8: Real-time Updates
- [ ] Option 9: Task Statistics Dashboard

## Additional Notes
<!-- Any other information you'd like to share about your implementation -->

[Write your response here]

---

## Submission Checklist
<!-- Verify before submitting -->

- [ ] Code pushed to public GitHub repository
- [ ] All mandatory requirements completed
- [ ] Code is tested and functional
- [ ] README updated (if needed)
- [ ] This SUBMISSION.md file completed
- [ ] MS Teams recording completed and shared
- [ ] GitHub repository URL provided to RM
- [ ] MS Teams recording link provided to RM
