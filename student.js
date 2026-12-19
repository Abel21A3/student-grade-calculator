
const readline = require("readline");

// Create input interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Collect student information
function ask(question) {
    return new Promise(resolve => {
        rl.question(question, resolve);
    });
}

async function calculateGrade() {
    console.log("\n===== STUDENT GRADE CALCULATOR =====\n");

    const name = await ask("Enter student name: ");
    const id = await ask("Enter student ID: ");

    const subjects = [
        "Mathematics",
        "English",
        "Physics",
        "Chemistry",
        "Biology"
    ];

    let total = 0;

    for (const subject of subjects) {
        let score;

        while (true) {
            score = Number(await ask(`Enter ${subject} score (0-100): `));

            if (Number.isFinite(score) && score >= 0 && score <= 100) {
                break;
            }

            console.log("Invalid score! Enter a number between 0 and 100.");
        }

        total += score;
    }

    // Calculate average
    const average = total / subjects.length;

    // Determine grade
    let grade;

    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Display results
    console.log("\n========== STUDENT RESULT ==========");
    console.log(`Student Name : ${name}`);
    console.log(`Student ID   : ${id}`);
    console.log(`Total Score  : ${total}`);
    console.log(`Average      : ${average.toFixed(2)}`);
    console.log(`Final Grade  : ${grade}`);
    console.log("====================================\n");

    rl.close();
}

calculateGrade();
