let grade = prompt("Please enter your grade");
switch(true){
    case grade >= 90 && grade <= 100:
        document.writeln("A");
        break;
    case grade >= 80 && grade < 90:
        document.writeln("B");
        break;
    case grade >= 60 && grade < 80:
        document.writeln("C");
        break;
    case grade >= 50 && grade < 60:
        document.writeln("D");
        break;
    case grade >= 0 && grade < 50:
        document.writeln("F");
        break;
    default:
        document.writeln("Please Enter a number from 0 to 100")
}