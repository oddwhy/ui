<?php

namespace App;

use Symfony\Bundle\FrameworkBundle\Kernel\MicroKernelTrait;
use Symfony\Component\Config\Resource\GlobResource;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\HttpKernel\Kernel as BaseKernel;

class Kernel extends BaseKernel
{
    use MicroKernelTrait;

    /**
     * The kit lives at the root of the repository, one directory above this application.
     * Each recipe directory is wired as if its files had been installed here, so the
     * previews run the exact code that "ux:install" copies.
     */
    protected function build(ContainerBuilder $container): void
    {
        $kitDir = \dirname($this->getProjectDir());
        // This application is a directory of the kit too, but it is not a recipe.
        $site = basename($this->getProjectDir());

        // In dev, rebuild the container when a recipe gets its first template or controller.
        $container->addResource(new GlobResource($kitDir, '/*/templates/components/*.twig', false));
        $container->addResource(new GlobResource($kitDir, '/*/assets/controllers/*.js', false));
        // AssetMapper caches the list of Stimulus controllers and does not notice new directories.
        (new Filesystem())->remove($container->getParameter('kernel.cache_dir').'/asset_mapper');

        $twigPaths = [];
        foreach (glob($kitDir.'/*/templates', \GLOB_ONLYDIR) ?: [] as $dir) {
            if (basename(\dirname($dir)) !== $site) {
                $twigPaths[$dir] = null;
            }
        }

        $controllerPaths = ['%kernel.project_dir%/assets/controllers'];
        $assetPaths = [];
        foreach (glob($kitDir.'/*/assets/controllers', \GLOB_ONLYDIR) ?: [] as $dir) {
            if (basename(\dirname($dir, 2)) !== $site) {
                $controllerPaths[] = $dir;
                $assetPaths[$dir] = 'kit/'.basename(\dirname($dir, 2));
            }
        }

        $container->prependExtensionConfig('twig', ['paths' => $twigPaths]);
        $container->prependExtensionConfig('stimulus', ['controller_paths' => $controllerPaths]);
        $container->prependExtensionConfig('asset_mapper', ['paths' => $assetPaths]);
    }

    /**
     * @return list<string> An array of allowed values for APP_ENV
     */
    private function getAllowedEnvs(): array
    {
        return ['prod', 'dev', 'test'];
    }
}
