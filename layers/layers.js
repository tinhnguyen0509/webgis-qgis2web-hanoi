var wms_layers = [];

var format_DiaPhan_Tinh_2025_0 = new ol.format.GeoJSON();
var features_DiaPhan_Tinh_2025_0 = format_DiaPhan_Tinh_2025_0.readFeatures(json_DiaPhan_Tinh_2025_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DiaPhan_Tinh_2025_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DiaPhan_Tinh_2025_0.addFeatures(features_DiaPhan_Tinh_2025_0);
var lyr_DiaPhan_Tinh_2025_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DiaPhan_Tinh_2025_0, 
                style: style_DiaPhan_Tinh_2025_0,
                popuplayertitle: 'DiaPhan_Tinh_2025',
                interactive: true,
                title: '<img src="styles/legend/DiaPhan_Tinh_2025_0.png" /> DiaPhan_Tinh_2025'
            });
var format_Xa_HN_1 = new ol.format.GeoJSON();
var features_Xa_HN_1 = format_Xa_HN_1.readFeatures(json_Xa_HN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Xa_HN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Xa_HN_1.addFeatures(features_Xa_HN_1);
var lyr_Xa_HN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Xa_HN_1, 
                style: style_Xa_HN_1,
                popuplayertitle: 'Xa_HN',
                interactive: true,
                title: '<img src="styles/legend/Xa_HN_1.png" /> Xa_HN'
            });
var format_songsuoi_2 = new ol.format.GeoJSON();
var features_songsuoi_2 = format_songsuoi_2.readFeatures(json_songsuoi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_songsuoi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_songsuoi_2.addFeatures(features_songsuoi_2);
var lyr_songsuoi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_songsuoi_2, 
                style: style_songsuoi_2,
                popuplayertitle: 'songsuoi',
                interactive: true,
                title: '<img src="styles/legend/songsuoi_2.png" /> songsuoi'
            });
var format_matnuoc_3 = new ol.format.GeoJSON();
var features_matnuoc_3 = format_matnuoc_3.readFeatures(json_matnuoc_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_matnuoc_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_matnuoc_3.addFeatures(features_matnuoc_3);
var lyr_matnuoc_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_matnuoc_3, 
                style: style_matnuoc_3,
                popuplayertitle: 'matnuoc',
                interactive: true,
                title: '<img src="styles/legend/matnuoc_3.png" /> matnuoc'
            });
var format_duongbo_4 = new ol.format.GeoJSON();
var features_duongbo_4 = format_duongbo_4.readFeatures(json_duongbo_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_duongbo_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_duongbo_4.addFeatures(features_duongbo_4);
var lyr_duongbo_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_duongbo_4, 
                style: style_duongbo_4,
                popuplayertitle: 'duongbo',
                interactive: true,
                title: '<img src="styles/legend/duongbo_4.png" /> duongbo'
            });
var format_khudancu_5 = new ol.format.GeoJSON();
var features_khudancu_5 = format_khudancu_5.readFeatures(json_khudancu_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_khudancu_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_khudancu_5.addFeatures(features_khudancu_5);
var lyr_khudancu_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_khudancu_5, 
                style: style_khudancu_5,
                popuplayertitle: 'khudancu',
                interactive: true,
                title: '<img src="styles/legend/khudancu_5.png" /> khudancu'
            });
var format_congtrinh_6 = new ol.format.GeoJSON();
var features_congtrinh_6 = format_congtrinh_6.readFeatures(json_congtrinh_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_congtrinh_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_congtrinh_6.addFeatures(features_congtrinh_6);
var lyr_congtrinh_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_congtrinh_6, 
                style: style_congtrinh_6,
                popuplayertitle: 'congtrinh',
                interactive: true,
                title: '<img src="styles/legend/congtrinh_6.png" /> congtrinh'
            });
var format_Flood_points_Hanoi_7 = new ol.format.GeoJSON();
var features_Flood_points_Hanoi_7 = format_Flood_points_Hanoi_7.readFeatures(json_Flood_points_Hanoi_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flood_points_Hanoi_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flood_points_Hanoi_7.addFeatures(features_Flood_points_Hanoi_7);
cluster_Flood_points_Hanoi_7 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Flood_points_Hanoi_7
});
var lyr_Flood_points_Hanoi_7 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Flood_points_Hanoi_7, 
                style: style_Flood_points_Hanoi_7,
                popuplayertitle: 'Flood_points_Hanoi',
                interactive: true,
    title: 'Flood_points_Hanoi<br />\
    <img src="styles/legend/Flood_points_Hanoi_7_0.png" /> <br />' });

lyr_DiaPhan_Tinh_2025_0.setVisible(true);lyr_Xa_HN_1.setVisible(true);lyr_songsuoi_2.setVisible(true);lyr_matnuoc_3.setVisible(true);lyr_duongbo_4.setVisible(true);lyr_khudancu_5.setVisible(true);lyr_congtrinh_6.setVisible(true);lyr_Flood_points_Hanoi_7.setVisible(true);
var layersList = [lyr_DiaPhan_Tinh_2025_0,lyr_Xa_HN_1,lyr_songsuoi_2,lyr_matnuoc_3,lyr_duongbo_4,lyr_khudancu_5,lyr_congtrinh_6,lyr_Flood_points_Hanoi_7];
lyr_DiaPhan_Tinh_2025_0.set('fieldAliases', {'maTinh': 'maTinh', 'tenTinh': 'tenTinh', 'dienTich': 'dienTich', 'danSo': 'danSo', 'tptinhtruo': 'tptinhtruo', 'trungtamhc': 'trungtamhc', });
lyr_Xa_HN_1.set('fieldAliases', {'tenTinh': 'tenTinh', 'maTinh': 'maTinh', 'tenXa': 'tenXa', 'maXa': 'maXa', 'danSo': 'danSo', 'dienTich': 'dienTich', 'ghiChu': 'ghiChu', });
lyr_songsuoi_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'width': 'width', 'name': 'name', 'Shape_Leng': 'Shape_Leng', });
lyr_matnuoc_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_duongbo_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', 'Shape_Leng': 'Shape_Leng', });
lyr_khudancu_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_congtrinh_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Flood_points_Hanoi_7.set('fieldAliases', {'name': 'name', });
lyr_DiaPhan_Tinh_2025_0.set('fieldImages', {'maTinh': '', 'tenTinh': '', 'dienTich': '', 'danSo': '', 'tptinhtruo': '', 'trungtamhc': '', });
lyr_Xa_HN_1.set('fieldImages', {'tenTinh': '', 'maTinh': '', 'tenXa': '', 'maXa': '', 'danSo': '', 'dienTich': '', 'ghiChu': '', });
lyr_songsuoi_2.set('fieldImages', {'OBJECTID': '', 'osm_id': '', 'code': '', 'fclass': '', 'width': '', 'name': '', 'Shape_Leng': '', });
lyr_matnuoc_3.set('fieldImages', {'OBJECTID': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_duongbo_4.set('fieldImages', {'OBJECTID': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'ref': '', 'oneway': '', 'maxspeed': '', 'layer': '', 'bridge': '', 'tunnel': '', 'Shape_Leng': '', });
lyr_khudancu_5.set('fieldImages', {'OBJECTID': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_congtrinh_6.set('fieldImages', {'OBJECTID': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'type': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_Flood_points_Hanoi_7.set('fieldImages', {'name': 'TextEdit', });
lyr_DiaPhan_Tinh_2025_0.set('fieldLabels', {'maTinh': 'no label', 'tenTinh': 'inline label - visible with data', 'dienTich': 'inline label - visible with data', 'danSo': 'no label', 'tptinhtruo': 'inline label - visible with data', 'trungtamhc': 'inline label - visible with data', });
lyr_Xa_HN_1.set('fieldLabels', {'tenTinh': 'inline label - visible with data', 'maTinh': 'no label', 'tenXa': 'inline label - visible with data', 'maXa': 'no label', 'danSo': 'no label', 'dienTich': 'inline label - visible with data', 'ghiChu': 'inline label - visible with data', });
lyr_songsuoi_2.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'width': 'inline label - visible with data', 'name': 'inline label - visible with data', 'Shape_Leng': 'no label', });
lyr_matnuoc_3.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_duongbo_4.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', 'ref': 'inline label - visible with data', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'Shape_Leng': 'no label', });
lyr_khudancu_5.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'inline label - visible with data', 'name': 'inline label - visible with data', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_congtrinh_6.set('fieldLabels', {'OBJECTID': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'inline label - visible with data', 'type': 'inline label - visible with data', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Flood_points_Hanoi_7.set('fieldLabels', {'name': 'inline label - visible with data', });
lyr_Flood_points_Hanoi_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});