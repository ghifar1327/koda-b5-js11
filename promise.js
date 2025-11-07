function jhon(pay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pay === "bayar") {
        resolve("jhon");
      } else {
        reject("jhon belum bayar");
      }
    }, 1500);
  });
}
function ed(pay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pay === "bayar") {
        resolve("Ed");
      } else {
        reject("Ed belum bayar");
      }
    }, 2e3);
  });
}
function jane(pay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pay === "bayar") {
        resolve("Jane");
      } else {
        reject("jane belum bayar");
      }
    }, 5e2);
  });
}
jhon("bayar")
  .then((res) => {
    console.log(res);
    return ed("bayar");
  })
  .then((res) => {
    console.log(res);
    return jane("bayar");
  }).then((res)=>{
    console.log(res)
  })
  .catch((error) => {
    console.log(error);
  });

async function antrian() {
  try {
    let res = await jhon('bayar');
    console.log(res);
    res = await ed('bayar');
    console.log(res);
    res = await jane('bayar');
    console.log(res)
  } catch (error) {
    console.log(error);
  }
}
antrian();
