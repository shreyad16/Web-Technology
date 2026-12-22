var mysql=require("mysql");

var con=mysql.createConnection
({
    host:"localhost",
    user:"root",
    password:"",
    database:"webtech_b1"
    
});
con.connect(function(err)
{
    if(err) throw err;
    console.log("Connected");
    var sql="INSERT INTO student (rollno, per, name) VALUES (1, 85, 'Shreya')";
    con.query(sql, 
        function(err,result)
        {
        if(err) throw err;
        console.log("Record inserted");
        });


});
    