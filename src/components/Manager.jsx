import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [PasswordArry, setPasswordArray] = useState([]);

  const getpasswords = async () => {
    let req = await fetch("http://localhost:3000/")
    let passwords = await req.json();
    console.log(passwords)
    setPasswordArray(passwords)
  }
  

  useEffect(() => {
    getpasswords();
  }, []);

  const copytext = (Text) => {
    toast('🦄 Copied to clipboard', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(Text)
  }

  const showpassword = () => {
    passwordRef.current.type = "text";
    if (
      ref.current.src.includes("pngs/hide-icon-svg-download-png-7817929.webp")
    ) {
      ref.current.src = "pngs/eye-icon-svg-download-png-7008864.webp";
      passwordRef.current.type = "password";
    } else {
      passwordRef.current.type = "text";
      ref.current.src = "pngs/hide-icon-svg-download-png-7817929.webp";
    }
  };

  const savepassword = async() => {
    if(form.site.length>3 && form.username.length>3 && form.password.length>3){
       await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: form.id})
      });

      setPasswordArray([...PasswordArry, {...form, id:uuidv4()}])
       await fetch("http://localhost:3000/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({...form, id:uuidv4()})
      });
      console.log([...PasswordArry, form])
      setform({ site: "", username: "", password: "" })
      toast('Password saved sucessfully!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
    else{
      toast('Password not saved!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }

  };
   const deletepassword = async(id) => {
    console.log("deleting password with id", id)
    let c= confirm("do you really want to delete this password?")
    if(c){
      setPasswordArray(PasswordArry.filter(item=>item.id!==id))
    let res = await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id})
      });
    toast('Password deleted!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      
    });

    }
    
  };
   const editpassword = (id) => {
    console.log("editing password with id", id)
    setform({...PasswordArry.filter(i=>i.id===id)[0], id: id})
    setPasswordArray(PasswordArry.filter(item=>item.id!==id))
  }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        
      />
      <div>
        <div className="fixed inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
      </div>

      <div className="p-2 md:p-0 md:mycontainer min-h-[88.8vh]">
        <h1 className="text-4xl text font-bold text-center">
          <span className="text-green-700">&lt;</span>

          <span>Pass</span>
          <span className="text-green-700">OP/&gt;</span>
        </h1>
        <p className="text-green-900 text-center text-lg">
          Your own Password Manager
        </p>

        <div className=" flex flex-col p-4 text-black gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter Website URL"
            type="text"
            className="rounded-full border border-green-500 w-full p-4 py-1"
            name="site"
            id="site"
          />
          <div className="flex flex-col md:flex-row w-full justify-between gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              type="text"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              name="username"
              id="username"
            />
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                type="password"
                className="rounded-full border border-green-500 w-full p-4 py-1"
                name="password"
                id="password"
              />
              <span
                className="absolute right-[3px] top-[4px] cursor-pointer"
                onClick={showpassword}
              >
                <img
                  ref={ref}
                  className="p-1"
                  width={26}
                  src="pngs/eye-icon-svg-download-png-7008864.webp"
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <button
            onClick={savepassword}
            className="flex px-7 py-2 gap-2 w-fit bg-green-400 justify-center items-center hover:bg-green-300 rounded-full border border-green-900"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Add Password
          </button>
        </div>
        <div className="passwords">
          <h2 className="font-bold text-2xl py-4 ">Your Passwords</h2>
          {PasswordArry.length === 0 && <div>No passwords to show</div>}
          {PasswordArry.length != 0 && (
            <table className="table-auto w-full rounded-md overflow-hidden mb-10">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="py-2">site</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Passwords</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-green-100">
                {PasswordArry.map((items, index) => {
                  return (
                    <tr key={index}>
                      <td className="text-center border border-white py-2">
                        <div className="flex item-center justify-center">
                          <a href={items.site} target="_blank">
                            {items.site}
                          </a>

                          <div
                            className="lordiconcopy size-7 cursor-pointer"
                            onClick={() => { copytext(items.site) }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="text-center border border-white py-2">
                        <div className="flex item-center justify-center">
                          <span>{items.username}</span>
                          <div
                            className="lordiconcopy size-7 cursor-pointer"
                            onClick={() => { copytext(items.username) }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="text-center border border-white py-2">
                        <div className="flex item-center justify-center">
                          <span>{"*".repeat(items.password.length)}</span>
                          <div
                            className="lordiconcopy size-7 cursor-pointer"
                            onClick={() => { copytext(items.password) }}
                          >
                            <lord-icon
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="text-center border border-white py-2">
                       
                          <span className="cursor-pointer mx-2" onClick={()=>{editpassword(items.id)}}>
                            <lord-icon
                              src="https://cdn.lordicon.com/umuwriak.json"
                              trigger="hover"
                              style={{"width":"25px", "height":"25px"}}>
                            </lord-icon>
                          </span>

                          <span className="cursor-pointer mx-2" onClick={()=>{deletepassword(items.id)}}>
                            <lord-icon
                              src="https://cdn.lordicon.com/xyfswyxf.json"
                              trigger="hover"
                              style={{"width":"25px", "height":"25px"}}>
                            </lord-icon>
                          </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
