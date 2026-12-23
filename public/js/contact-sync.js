{
const D={"route":{"title":"How a sync travels","claim":"Each PC writes only to its own mailbox and meets the others in one private SharePoint folder","w":960,"h":330,
"groups":[{"x":10,"y":8,"w":940,"h":110,"t":"Each person's own Microsoft 365 mailbox"}],
"nodes":{
 "ym":{"x":160,"y":72,"t":"Your mailbox","s":"Outlook and phone"},
 "am":{"x":480,"y":72,"t":"Ann's mailbox","s":"Outlook and phone"},
 "bm":{"x":800,"y":72,"t":"Ben's mailbox","s":"Outlook and phone"},
 "yp":{"x":160,"y":185,"t":"Your PC","s":"Contact Sync"},
 "ap":{"x":480,"y":185,"t":"Ann's PC","s":"Contact Sync"},
 "bp":{"x":800,"y":185,"t":"Ben's PC","s":"Contact Sync"},
 "sp":{"x":480,"y":288,"t":"Private SharePoint folder","s":"one file of shared contacts per person","w":300,"k":"db"}},
"edges":[["yp","ym","read and write",{"lx":46}],["ap","am",""],["bp","bm",""],["yp","sp","publish",{"lx":-30}],["sp","ap","read",{"lx":22}],["bp","sp","publish",{"lx":30}]],
"steps":[
 {"e":0,"h":"Sign in as yourself","t":"Your PC signs in as you and reads the contacts you've marked Shared. Nobody's PC can open anybody else's mailbox."},
 {"e":3,"h":"Publish","t":"It writes one file of your shared contacts to a private SharePoint folder that only the group can open."},
 {"e":4,"h":"Read the others","t":"Ann's PC reads your file, and Ben's, and compares each contact field by field with the version everyone last agreed on."},
 {"e":1,"h":"Change only your own copy","t":"Ann's PC then updates the real copies in Ann's own Contacts folder, after showing her the list of changes."},
 {"on":["ym","am","bm"],"h":"Everywhere Outlook goes","t":"Because each person has a real copy, the contacts show up in every version of Outlook, on their phone and in caller ID."}]}};
document.querySelectorAll('[data-flow]').forEach(e=>Dia.flow(e,D[e.dataset.flow]));
}
