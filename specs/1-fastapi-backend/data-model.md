# Data Model: FastAPI Todo Backend

## Entities

### Task
- **id**: Integer (Primary Key, Auto-generated)
- **user_id**: String (Foreign Key to Better Auth user, indexed)
- **title**: String (Required, Max Length: 255)
- **description**: String (Optional, Max Length: 1000)
- **completed**: Boolean (Default: False)
- **created_at**: DateTime (Auto-generated on creation)
- **updated_at**: DateTime (Auto-generated on update)

#### Relationships
- Task belongs to User (via user_id foreign key)
- One user can have many tasks

#### Validation Rules
- title is required and cannot be empty
- title must be between 1 and 255 characters
- description, if provided, must be between 1 and 1000 characters
- user_id must correspond to a valid user in Better Auth system
- completed field can only be true/false

#### State Transitions
- Task starts with completed=False
- Task can transition from completed=False to completed=True
- Task can transition from completed=True to completed=False
- Task can be updated (title, description) regardless of completion status
- Task can be deleted when not needed

#### Indexes
- Primary Key: id
- Foreign Key Index: user_id (for efficient ownership queries)
- Created At Index: created_at (for sorting and filtering)