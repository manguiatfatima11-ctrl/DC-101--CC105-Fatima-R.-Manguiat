# Entity-Relationship Diagram - Student Information System

## ER Diagram

```mermaid
erDiagram
    STUDENTS {
        int id PK "AUTO_INCREMENT"
        varchar name "VARCHAR(100)"
        varchar course "VARCHAR(50)"
        int year_level
    }
```

## Database Schema

### Entity: STUDENTS

**Description:** Stores student information in the system.

**Attributes:**
- **id** (INT, PRIMARY KEY, AUTO_INCREMENT)
  - Unique identifier for each student record
  - Automatically generated
  
- **name** (VARCHAR(100))
  - Full name of the student
  - Required field
  
- **course** (VARCHAR(50))
  - Course/program the student is enrolled in
  - Examples: BSIT, BSCS, etc.
  - Required field
  
- **year_level** (INT)
  - Current year level of the student
  - Typically ranges from 1 to 4 or 1 to 5
  - Required field

## Current Database Structure

The system currently uses a simple single-table design:

```
┌─────────────────────────────────┐
│          STUDENTS               │
├─────────────────────────────────┤
│ PK │ id          │ INT          │
│    │ name        │ VARCHAR(100) │
│    │ course      │ VARCHAR(50)  │
│    │ year_level  │ INT          │
└─────────────────────────────────┘
```

## SQL Schema

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    course VARCHAR(50),
    year_level INT
);
```

## Notes

- This is a basic single-entity system suitable for simple student management
- The design can be extended in the future to include:
  - Courses table (normalize course information)
  - Enrollments table (many-to-many relationship between students and courses)
  - Departments table
  - Instructors table
  - Grades/Transcripts table

