(function(window, undefined) {
  var dictionary = {
    "0f32de4b-3508-4f40-bbde-63a119cc03c7": "Home Page",
    "15b940fb-0ed4-40dc-af39-54d0d14f9389": "BOOKING",
    "11426a32-f0cc-4c11-bb4a-83b69b88b50d": "EXPLORE",
    "f3d3d447-eb3c-432e-aa52-e91729e4c296": "CONTACT",
    "6c9831be-bcd5-4d0f-ae6d-fce7128141de": "ABOUT",
    "f39803f7-df02-4169-93eb-7547fb8c961a": "Template 1",
    "b3ad795e-629c-4709-839a-4db4165fe9c5": "Rectangle 5",
    "30c0c891-3c6d-4ead-856f-d8cac1712fe9": "Dynamic panel 5",
    "bb8abf58-f55e-472d-af05-a7d1bb0cc014": "default"
  };

  var uriRE = /^(\/#)?(screens|templates|masters|scenarios)\/(.*)(\.html)?/;
  window.lookUpURL = function(fragment) {
    var matches = uriRE.exec(fragment || "") || [],
        folder = matches[2] || "",
        canvas = matches[3] || "",
        name, url;
    if(dictionary.hasOwnProperty(canvas)) { /* search by name */
      url = folder + "/" + canvas;
    }
    return url;
  };

  window.lookUpName = function(fragment) {
    var matches = uriRE.exec(fragment || "") || [],
        folder = matches[2] || "",
        canvas = matches[3] || "",
        name, canvasName;
    if(dictionary.hasOwnProperty(canvas)) { /* search by name */
      canvasName = dictionary[canvas];
    }
    return canvasName;
  };
})(window);