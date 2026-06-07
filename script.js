// 传送组件（平滑移动到目标点）
AFRAME.registerComponent("smooth-teleport", {
  schema: {
    target: { type: "vec3" }
  },
  init: function () {
    this.el.addEventListener("click", function () {
      var data = this.components["smooth-teleport"].data;
      var rig = document.querySelector("#rig");
      rig.removeAttribute("animation");
      rig.setAttribute("animation", {
        property: "position",
        to: data.target.x + " " + data.target.y + " " + data.target.z,
        dur: 1200,
        easing: "easeInOutQuad"
      });
    });
  }
});

// 动态生成 3x3 桌椅（每桌两椅 + 两台电脑）
window.addEventListener("load", function () {
  var container = document.querySelector("#studentDesks");
  if (!container) {
    console.error("未找到 #studentDesks 容器");
    return;
  }

  var rows = 3;
  var cols = 3;
  var startX = -4;
  var startZ = 1;
  var stepX = 4;
  var stepZ = 3.5;
  var offsetZ = -1.5;
  
  var deskScale = 1.95;
  var deskY = 0.5;
  var chairScale = 1.2;
  var chairY = 0.05;
  var chairOffsetZ = 1.2;
  var chairOffsetX1 = -0.6;
  var chairOffsetX2 = 0.6;
  
  var pcScale = 0.5;
  var pcY = 1.21;
  var pcOffsetX1 = -0.53;
  var pcOffsetX2 = 0.53;
  var pcOffsetZ = 0.1;
  var pcRotY = 0;
  
  for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
      var x = startX + c * stepX;
      var z = startZ + r * stepZ + offsetZ;
      
      // 桌子
      var desk = document.createElement("a-entity");
      desk.setAttribute("gltf-model", "#deskModel");
      desk.setAttribute("position", x + " " + deskY + " " + z);
      desk.setAttribute("rotation", "0 180 0");
      desk.setAttribute("scale", deskScale + " " + deskScale + " " + deskScale);
      container.appendChild(desk);
      
      // 左椅
      var chairLeft = document.createElement("a-entity");
      chairLeft.setAttribute("gltf-model", "#chairModel");
      chairLeft.setAttribute("position", (x + chairOffsetX1) + " " + chairY + " " + (z + chairOffsetZ));
      chairLeft.setAttribute("rotation", "0 180 0");
      chairLeft.setAttribute("scale", chairScale + " " + chairScale + " " + chairScale);
      container.appendChild(chairLeft);
      
      // 右椅
      var chairRight = document.createElement("a-entity");
      chairRight.setAttribute("gltf-model", "#chairModel");
      chairRight.setAttribute("position", (x + chairOffsetX2) + " " + chairY + " " + (z + chairOffsetZ));
      chairRight.setAttribute("rotation", "0 180 0");
      chairRight.setAttribute("scale", chairScale + " " + chairScale + " " + chairScale);
      container.appendChild(chairRight);
      
      // 左电脑
      var pcLeft = document.createElement("a-entity");
      pcLeft.setAttribute("gltf-model", "#pcModel");
      pcLeft.setAttribute("position", (x + pcOffsetX1) + " " + pcY + " " + (z + pcOffsetZ));
      pcLeft.setAttribute("rotation", "0 " + pcRotY + " 0");
      pcLeft.setAttribute("scale", pcScale + " " + pcScale + " " + pcScale);
      container.appendChild(pcLeft);
      
      // 右电脑
      var pcRight = document.createElement("a-entity");
      pcRight.setAttribute("gltf-model", "#pcModel");
      pcRight.setAttribute("position", (x + pcOffsetX2) + " " + pcY + " " + (z + pcOffsetZ));
      pcRight.setAttribute("rotation", "0 " + pcRotY + " 0");
      pcRight.setAttribute("scale", pcScale + " " + pcScale + " " + pcScale);
      container.appendChild(pcRight);
    }
  }
  console.log("教室生成完成 (A-Frame 1.2.0)");
});