var wms_layers = [];

var format_Aberdeen_Pasture_Boundary_0 = new ol.format.GeoJSON();
var features_Aberdeen_Pasture_Boundary_0 = format_Aberdeen_Pasture_Boundary_0.readFeatures(json_Aberdeen_Pasture_Boundary_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aberdeen_Pasture_Boundary_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aberdeen_Pasture_Boundary_0.addFeatures(features_Aberdeen_Pasture_Boundary_0);
var lyr_Aberdeen_Pasture_Boundary_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aberdeen_Pasture_Boundary_0, 
                style: style_Aberdeen_Pasture_Boundary_0,
                popuplayertitle: "Aberdeen_Pasture_Boundary",
                interactive: false,
                title: '<img src="styles/legend/Aberdeen_Pasture_Boundary_0.png" /> Aberdeen_Pasture_Boundary'
            });
var format_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1 = new ol.format.GeoJSON();
var features_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1 = format_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.readFeatures(json_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.addFeatures(features_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1);
var lyr_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1, 
                style: style_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1,
                popuplayertitle: "CSA_WPE_Aberdeen_Fieldwork_Points_2025",
                interactive: true,
                title: '<img src="styles/legend/CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.png" /> CSA_WPE_Aberdeen_Fieldwork_Points_2025'
            });

lyr_Aberdeen_Pasture_Boundary_0.setVisible(true);lyr_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.setVisible(true);
var layersList = [lyr_Aberdeen_Pasture_Boundary_0,lyr_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1];
lyr_Aberdeen_Pasture_Boundary_0.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'layer': 'layer', 'path': 'path', });
lyr_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.set('fieldAliases', {'CID': 'CID', 'MERGE_SRC': 'MERGE_SRC', 'ID': 'ID', 'Class': 'Class', 'Class_No': 'Class_No', 'Longitude': 'Longitude', 'Latitude': 'Latitude', });
lyr_Aberdeen_Pasture_Boundary_0.set('fieldImages', {'id': '', 'Name': '', 'Shape_Leng': '', 'Shape_Area': '', 'layer': '', 'path': '', });
lyr_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.set('fieldImages', {'CID': '', 'MERGE_SRC': '', 'ID': '', 'Class': '', 'Class_No': '', 'Longitude': '', 'Latitude': '', });
lyr_Aberdeen_Pasture_Boundary_0.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.set('fieldLabels', {'CID': 'no label', 'MERGE_SRC': 'no label', 'ID': 'no label', 'Class': 'no label', 'Class_No': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', });
lyr_CSA_WPE_Aberdeen_Fieldwork_Points_2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});