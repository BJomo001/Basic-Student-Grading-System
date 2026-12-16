function Gradecheck()
{

let Marks = parseInt(document.getElementById("marks").value);
let result = document.getElementById("result");

if (Marks >= 90 && Marks <= 100)
{
    result.textContent = "Congratulations! You got an A, distinction achieved.";
}
else if (Marks >= 80 && Marks < 90)
{
    result.textContent = "Congratulations! You got an A-, excellent work.";
}
else if (Marks >= 70 && Marks < 80)
{
    result.textContent = "Congratulations! You got a B+, very good work!";
}
else if (Marks >= 60 && Marks < 70)
{
    result.textContent = "Congratulations! You got a B-, keep striving for improvement.";
}
else if (Marks >= 50 && Marks < 60)
{
    result.textContent = "Congratulations! You got a C, you passed, but there's room for improvement.";
}
else if (Marks >= 40 && Marks < 50)
{
    result.textContent = "Sorry! You got a D, keep working hard.";
}
else if (Marks >= 0 && Marks < 40)
{
    result.textContent = "Sorry! You got an F, but don't give up! Keep working hard.";
}
else
{
    result.textContent = "Invalid marks entered, please enter marks between 0 and 100.";
}
}