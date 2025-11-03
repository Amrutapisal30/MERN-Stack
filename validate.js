module.exports=(req,res,next)=>
{
      var uname=req.body.uname;
      var age=req.body.age;
      var mno=req.body.mno;
      const pattern='(^[789]{1,1})+([0-9]{9,9})$'
      if (!uname || !age || !mno)  {
    res.send("<h1 style='color:red'>Please provide uname, age, and mno</h1>");
  } 
  else if (uname.length < 4){
    res.send("<h1 style='color:red'>Username must be at least 4 characters long</h1>");
  }
      else if(!(age>=18 && age<=50)){
        res.send("<h1 style='color:red'>Please enter age between 18 to 50</h1>")
      }
      else if(!mno.match(pattern)){
        res.send("<h1 style='color:red'>please enter correct mobile no</h1>")
      }
      else{
         next()
      }
}
