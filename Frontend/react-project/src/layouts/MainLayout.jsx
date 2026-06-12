useEffect(() => {
  const user = localStorage.getItem("user");

  if (user) {
    console.log("User already logged in");
  } else {
    console.log("No user found");
  }
}, []);