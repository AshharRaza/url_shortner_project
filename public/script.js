function copyShort(code) {
  const url = `${window.location.origin}/${code}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => alert("Copied: " + url));
  } else {
    const inp = document.createElement("input");
    document.body.appendChild(inp);
    inp.value = url;
    inp.select();
    document.execCommand("copy");
    inp.remove();
    alert("Copied: " + url);
  }
}
