from django.core.management.base import BaseCommand, CommandError
from blog.models import GraphNode, GraphEdge
import json
import os


class Command(BaseCommand):
    help = (
        'Import knowledge graph data from a JSON file. Nodes and edges are upserted, '
        'so the command can also merge an extension file (with optional "bridge_edges") '
        'into the existing graph.'
    )

    def add_arguments(self, parser):
        parser.add_argument(
            'path',
            nargs='?',
            default=os.path.join('static', 'js', 'knowledge-graph-data.json'),
            help='JSON file to import (default: static/js/knowledge-graph-data.json)',
        )
        parser.add_argument(
            '--week',
            type=int,
            choices=[1, 2, 3, 4],
            help='Week to use for nodes whose "week" is missing or null',
        )

    def handle(self, *args, **options):
        json_path = options['path']
        default_week = options['week']

        self.stdout.write(f'Loading data from {json_path}...')

        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        missing_week = [n['id'] for n in data['nodes'] if n.get('week') is None]
        if missing_week and default_week is None:
            raise CommandError(
                f'{len(missing_week)} node(s) have no week ({", ".join(missing_week)}). '
                'Pass --week 1-4 to assign one.'
            )

        # Import nodes
        self.stdout.write('Importing nodes...')
        nodes_created = 0
        nodes_updated = 0

        for node_data in data['nodes']:
            node, created = GraphNode.objects.update_or_create(
                node_id=node_data['id'],
                defaults={
                    'label': node_data['label'],
                    'kind': node_data['kind'],
                    'day': node_data.get('day'),
                    'week': node_data.get('week') or default_week,
                    'summary': node_data['summary'],
                    'example': node_data.get('example', ''),
                }
            )
            if created:
                nodes_created += 1
            else:
                nodes_updated += 1

        self.stdout.write(self.style.SUCCESS(
            f'Nodes: {nodes_created} created, {nodes_updated} updated'
        ))

        # Import edges (plus bridge edges linking new nodes to existing ones)
        self.stdout.write('Importing edges...')
        edges_created = 0
        edges_updated = 0

        for edge_data in data['edges'] + data.get('bridge_edges', []):
            try:
                source = GraphNode.objects.get(node_id=edge_data['source'])
                target = GraphNode.objects.get(node_id=edge_data['target'])
            except GraphNode.DoesNotExist:
                raise CommandError(
                    f'Edge {edge_data["source"]} → {edge_data["target"]} references an unknown node'
                )

            edge, created = GraphEdge.objects.update_or_create(
                source=source,
                target=target,
                relation=edge_data['relation'],
                defaults={
                    'basis': edge_data['basis'],
                }
            )
            if created:
                edges_created += 1
            else:
                edges_updated += 1

        self.stdout.write(self.style.SUCCESS(
            f'Edges: {edges_created} created, {edges_updated} updated'
        ))

        self.stdout.write(self.style.SUCCESS('Import complete!'))
