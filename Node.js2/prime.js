/*const a=1;
function prime(a)
{
    if(a==1 && a==2)
        return 0;
    else if(a%2==0)
        return 1;
}
const r=prime(a);
if(r==1)
    console.log("The number is not a prime number\n");
else
    console.log("The number is prime\n");*/
let num=7;
let isprime=true;

if(num<=1)
{
    isprime=false;
}
else
{
    for(i=2;i<num;i++)
    {
        if(num%1===0)
        {
            isprime=false;
            break;
        }
    }
}
if(isprime===false)
{
    console.log("The number is not a prime\n");
}
else 
{
    console.log("The number is a prime\n");
}
